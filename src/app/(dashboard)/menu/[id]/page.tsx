import { RequireActiveSession } from "@/features/auth/components/RequireSession";
import type { Metadata } from "next";
import { Suspense } from "react";
import MenuRecipeDetail from "@/features/menu/components/MenuRecipeDetail";

export const metadata: Metadata = {
  title: "Detail Resep MPASI | Geazy",
  description:
    "Lihat bahan, langkah memasak, dan informasi nutrisi resep MPASI.",
};

interface MenuRecipePageProps {
  params: Promise<{
    id: string;
  }>;
}

const MenuRecipePage = ({ params }: MenuRecipePageProps) => (
  <RequireActiveSession>
    <Suspense fallback={<p role="status">Memuat resep…</p>}>
      <RecipeDetails params={params} />
    </Suspense>
  </RequireActiveSession>
);

async function RecipeDetails({ params }: MenuRecipePageProps) {
  const { id } = await params;
  return <MenuRecipeDetail recipeId={id} />;
}

export default MenuRecipePage;
