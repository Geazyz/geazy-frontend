"use client";

import { useDeferredValue, useRef, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import {
  mealTimes,
  type FoodLogDTO,
  type FoodLogItemDTO,
  type MealTimeDTO,
  type TKPIFoodDTO,
} from "@/shared/repository/nutrilog/dto";
import {
  useFoodSearchQuery,
  useParseFoodMutation,
  useSaveFoodLogMutation,
} from "@/shared/repository/nutrilog/query";
import { mealTimeLabels } from "@/features/nutrilog/utils/api-nutrilog";
import { formatNutrilogDate } from "@/features/nutrilog/utils/nutrilog.utils";

interface FoodEntryFormProps {
  childId: string;
  childName: string;
  date: string;
  entry?: FoodLogDTO;
  onSaved: () => void;
  onCancel: () => void;
}

export default function FoodEntryForm({
  childId,
  childName,
  date,
  entry,
  onSaved,
  onCancel,
}: FoodEntryFormProps) {
  const [text, setText] = useState(entry?.raw_text ?? "");
  const [mealTime, setMealTime] = useState<MealTimeDTO>(
    entry?.meal_time ?? "pagi",
  );
  const [items, setItems] = useState(() =>
    (entry?.items ?? []).map((item, key) => ({ ...item, key })),
  );
  const nextKey = useRef(items.length);
  const [keyword, setKeyword] = useState("");
  const [error, setError] = useState("");
  const deferredKeyword = useDeferredValue(keyword.trim());
  const search = useFoodSearchQuery(
    deferredKeyword.length >= 2 ? deferredKeyword : "",
  );
  const parse = useParseFoodMutation();
  const save = useSaveFoodLogMutation();
  const busy = parse.isPending || save.isPending;

  const appendItems = (newItems: FoodLogItemDTO[]) => {
    const rows = newItems.map((item) => ({ ...item, key: nextKey.current++ }));
    setItems((current) => [...current, ...rows]);
    setError("");
  };

  const addFood = (food: TKPIFoodDTO) => {
    appendItems([
      {
        tkpi_food_id: food.food_id,
        tkpi_food_name: food.name,
        amount: 0,
        unit: "g",
        grams: 0,
      },
    ]);
    setKeyword("");
  };

  return (
    <section className="space-y-5 rounded-[24px] border border-[#DCE8D4] bg-white p-5 sm:p-6">
      <div>
        <h2 className="text-primary text-lg font-bold">
          {entry ? "Edit Catatan Makanan" : "Catat Makanan"}
        </h2>
        <p className="text-sm text-[#789174]">
          {childName} · {formatNutrilogDate(date)}
        </p>
      </div>
      <form
        className="space-y-5"
        onSubmit={(event) => {
          event.preventDefault();
          if (busy) return;
          if (
            items.length === 0 ||
            items.some(
              (item) =>
                !item.tkpi_food_id ||
                !Number.isFinite(item.grams) ||
                item.grams <= 0,
            )
          ) {
            setError(
              "Tambahkan minimal satu bahan dan isi berat setiap bahan lebih dari 0 gram.",
            );
            return;
          }

          setError("");
          save.mutate(
            {
              childId,
              logId: entry?.id,
              data: {
                logged_date: date,
                meal_time: mealTime,
                raw_text: text.trim(),
                items: items.map(
                  ({ tkpi_food_id, input_name, amount, unit, grams }) => ({
                    tkpi_food_id,
                    input_name,
                    amount: amount > 0 && unit ? amount : grams,
                    unit: amount > 0 && unit ? unit : "g",
                    grams,
                  }),
                ),
              },
            },
            { onSuccess: onSaved },
          );
        }}
      >
        <fieldset disabled={busy} className="space-y-5">
          <label className="text-primary block space-y-2 text-sm font-semibold">
            Waktu makan
            <select
              className="block h-11 w-full rounded-xl border border-[#DDE8D7] px-3"
              value={mealTime}
              onChange={(event) =>
                setMealTime(event.target.value as MealTimeDTO)
              }
            >
              {mealTimes.map((time) => (
                <option value={time} key={time}>
                  {mealTimeLabels[time]}
                </option>
              ))}
            </select>
          </label>
          <div className="space-y-2">
            <label
              htmlFor="meal-description"
              className="text-primary text-sm font-semibold"
            >
              Deskripsi makanan
            </label>
            <textarea
              id="meal-description"
              value={text}
              maxLength={500}
              rows={3}
              onChange={(event) => {
                setText(event.target.value);
                parse.reset();
              }}
              placeholder="Contoh: 2 sendok makan nasi dan 1 butir telur rebus"
              className="block w-full rounded-xl border border-[#DDE8D7] p-3 text-sm"
            />
            <Button
              type="button"
              variant="outline"
              disabled={busy || text.trim().length < 2}
              onClick={() => {
                setError("");
                parse.mutate(text.trim(), {
                  onSuccess: (result) => {
                    const parsed = result?.items ?? [];
                    const matched = parsed.filter((item) => item.tkpi_food_id);
                    appendItems(matched);
                    if (matched.length === 0)
                      setError(
                        "Bahan belum dikenali. Cari bahan di katalog TKPI.",
                      );
                    else if (matched.length < parsed.length)
                      setError(
                        "Sebagian bahan belum dikenali. Tambahkan sisanya lewat pencarian TKPI.",
                      );
                  },
                });
              }}
            >
              {parse.isPending
                ? "Menganalisis…"
                : "Analisis dan Tambahkan Bahan"}
            </Button>
            {parse.isError && (
              <p role="alert" className="text-destructive text-sm">
                Analisis gagal. Coba lagi atau cari bahan secara manual.
              </p>
            )}
            {parse.data?.disclaimer && (
              <p className="text-xs text-[#789174]">{parse.data.disclaimer}</p>
            )}
          </div>
          <div className="space-y-2">
            <label
              htmlFor="food-search"
              className="text-primary text-sm font-semibold"
            >
              Cari bahan di katalog TKPI
            </label>
            <Input
              id="food-search"
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") event.preventDefault();
              }}
              autoComplete="off"
              placeholder="Contoh: telur ayam"
            />
            {keyword.trim().length >= 2 &&
              (deferredKeyword !== keyword.trim() || search.isPending ? (
                <p role="status" className="text-sm">
                  Mencari bahan…
                </p>
              ) : search.isError ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => void search.refetch()}
                >
                  Coba lagi cari bahan
                </Button>
              ) : search.data?.length ? (
                <ul className="max-h-52 divide-y overflow-auto rounded-xl border">
                  {search.data.map((food) => (
                    <li key={food.food_id}>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between gap-2 p-3 text-left text-sm hover:bg-[#F0F5EB]"
                        onClick={() => addFood(food)}
                      >
                        <span>
                          {food.name}
                          {food.category && (
                            <span className="ml-2 text-xs text-[#789174]">
                              {food.category}
                            </span>
                          )}
                        </span>
                        <Plus aria-hidden="true" className="size-4 shrink-0" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[#789174]">Bahan tidak ditemukan.</p>
              ))}
          </div>
          <div className="space-y-3">
            <h3 className="text-primary text-sm font-semibold">
              Bahan dan porsi
            </h3>
            {items.length === 0 && (
              <p className="text-sm text-[#789174]">
                Tambahkan bahan dari hasil analisis atau pencarian.
              </p>
            )}
            {items.map((item) => {
              const name =
                item.tkpi_food_name || item.input_name || item.tkpi_food_id;
              return (
                <div
                  key={item.key}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-primary text-sm font-semibold">{name}</p>
                    {item.unit !== "g" && (
                      <p className="text-xs text-[#789174]">
                        {item.amount} {item.unit}
                      </p>
                    )}
                  </div>
                  <label className="flex items-center gap-2 text-xs">
                    <Input
                      type="number"
                      min={0.01}
                      step="any"
                      inputMode="decimal"
                      aria-label={`Gram ${name}`}
                      className="w-24"
                      value={item.grams || ""}
                      onChange={(event) => {
                        const grams = Number(event.target.value);
                        setItems((current) =>
                          current.map((row) =>
                            row.key === item.key
                              ? { ...row, grams, amount: grams, unit: "g" }
                              : row,
                          ),
                        );
                      }}
                    />
                    g
                  </label>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={`Hapus bahan ${name}`}
                    onClick={() =>
                      setItems((current) =>
                        current.filter((row) => row.key !== item.key),
                      )
                    }
                  >
                    <Trash2 aria-hidden="true" className="size-4" />
                  </Button>
                </div>
              );
            })}
          </div>
        </fieldset>
        {error && (
          <p role="alert" className="text-destructive text-sm">
            {error}
          </p>
        )}
        {save.isError && (
          <p role="alert" className="text-destructive text-sm">
            Gagal menyimpan catatan. {save.error.message}
          </p>
        )}
        <div className="flex justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            onClick={onCancel}
          >
            Batal
          </Button>
          <Button type="submit" disabled={busy}>
            {save.isPending ? "Menyimpan…" : "Simpan Catatan"}
          </Button>
        </div>
      </form>
    </section>
  );
}
