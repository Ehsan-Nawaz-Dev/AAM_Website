import Image from "next/image";
import { brand } from "@/data/images";

/**
 * The AAM POWER logo, large and faint, fixed behind the page content. It
 * shows through the parts of the page without their own background and
 * stays in place while the page scrolls. Its parent must create a stacking
 * context (`isolate`) so the logo sits above the page colour.
 */
export function BrandWatermark() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 flex items-center justify-center overflow-hidden print:hidden">
      <Image src={brand.logo} alt="" sizes="(min-width: 1024px) 860px, 86vw" className="h-auto w-[min(86vw,860px)] select-none opacity-[0.05]" />
    </div>
  );
}
