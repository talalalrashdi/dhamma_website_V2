import { readFile } from "node:fs/promises";
import path from "node:path";

import { NextResponse } from "next/server";

import { getUploadRootDirectory } from "@/lib/server/admin-media-upload";

export const runtime = "nodejs";

const contentTypes = new Map<string, string>([
  [".avif", "image/avif"],
  [".gif", "image/gif"],
  [".jpeg", "image/jpeg"],
  [".jpg", "image/jpeg"],
  [".png", "image/png"],
  [".svg", "image/svg+xml"],
  [".webp", "image/webp"],
]);

type UploadRouteContext = {
  params: Promise<{ path: string[] }>;
};

function isSafePathSegment(segment: string) {
  return segment === path.basename(segment);
}

export async function GET(
  _request: Request,
  context: UploadRouteContext,
) {
  const { path: pathSegments } = await context.params;

  if (!pathSegments?.length || pathSegments.some((segment) => !isSafePathSegment(segment))) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const uploadRootDirectory = path.resolve(getUploadRootDirectory());
  const filePath = path.resolve(path.join(uploadRootDirectory, ...pathSegments));

  if (
    filePath !== uploadRootDirectory &&
    !filePath.startsWith(`${uploadRootDirectory}${path.sep}`)
  ) {
    return new NextResponse("Not Found", { status: 404 });
  }

  try {
    const fileBuffer = await readFile(filePath);
    const extension = path.extname(filePath).toLowerCase();

    return new NextResponse(fileBuffer, {
      headers: {
        "Cache-Control": "public, max-age=31536000, immutable",
        "Content-Disposition": "inline",
        "Content-Type": contentTypes.get(extension) ?? "application/octet-stream",
      },
    });
  } catch {
    return new NextResponse("Not Found", { status: 404 });
  }
}
