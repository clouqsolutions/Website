import Image from "next/image";
import type { Project } from "@/data/projects";
import { CartlyMock, DocuMindMock, FlowPilotMock } from "./Mockups";

const mocks = {
  flowpilot: FlowPilotMock,
  cartly: CartlyMock,
  documind: DocuMindMock,
} as const;

/**
 * Renders a project's preview. Pass `image` (a real screenshot in /public)
 * to replace the coded concept mockup once the product exists.
 */
export function ProductPreview({
  slug,
  image,
  className = "",
  label = true,
}: {
  slug: Project["slug"];
  image?: string;
  className?: string;
  label?: boolean;
}) {
  const Mock = mocks[slug];
  return (
    <div className={`mock relative ${className}`}>
      {image ? (
        <Image src={image} alt="" width={1600} height={1000} className="h-auto w-full rounded-xl" />
      ) : (
        <Mock />
      )}
      {label && !image && (
        <span className="t-label absolute left-2 top-2 rounded-full bg-ink/85 px-2.5 py-1.5 text-[0.5rem] text-fog backdrop-blur sm:left-4 sm:top-4 sm:px-3 sm:py-2 sm:text-[0.6rem]">
          Concept preview
        </span>
      )}
    </div>
  );
}
