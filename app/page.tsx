import { SiteHeader } from "@/components/site-header";
import { Ingredients } from "@/components/sections/ingredients";
import { Menu } from "@/components/sections/menu";
import { SiteFooter } from "@/components/sections/site-footer";
import { Showcase } from "@/components/showcase/showcase";
import { drinks } from "@/lib/drinks";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Showcase drinks={drinks} />
        <Menu drinks={drinks} />
        <Ingredients drinks={drinks} />
      </main>
      <SiteFooter />
    </>
  );
}
