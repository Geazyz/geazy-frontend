import { RequireActiveSession } from "@/features/auth/components/RequireSession";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MenuRecipeDetail from "@/features/menu/components/MenuRecipeDetail";
import { getMenuRecipeById } from "@/features/menu/utils/menu.utils";

export const metadata: Metadata = {
  title: "Detail Resep MPASI | Geazy",
  description:
    "Lihat bahan, langkah memasak, dan informasi nutrisi resep MPASI.",
};

interface MenuRecipePageProps {
  params: Promise<{
    recipeId: string;
  }>;
}

const MenuRecipePage = async ({ params }: MenuRecipePageProps) => {
  const { recipeId } = await params;

  const recipe = getMenuRecipeById(recipeId);

  if (!recipe) {
    notFound();
  }

  return (
    <RequireActiveSession>
      <MenuRecipeDetail recipe={recipe} />
    </RequireActiveSession>
  );
};

export default MenuRecipePage;
