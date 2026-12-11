import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

export const ogAlt = "Parsa Jafari, senior front-end engineer";
export const ogSize = { width: 1200, height: 630 };

export async function OgCard() {
  const newsreader = await readFile(
    join(
      process.cwd(),
      "node_modules/@fontsource/newsreader/files/newsreader-latin-600-normal.woff",
    ),
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f3efe6",
          color: "#161815",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 84,
            height: 6,
            background: "#e24a1b",
          }}
        />
        <div
          style={{
            display: "flex",
            fontFamily: "Newsreader",
            fontSize: 84,
            lineHeight: 1.05,
          }}
        >
          Parsa Jafari
        </div>
        <div
          style={{
            display: "flex",
            fontFamily: "Newsreader",
            fontSize: 32,
          }}
        >
          Product solutions and fast web apps
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Newsreader", data: newsreader, style: "normal", weight: 600 },
      ],
    },
  );
}
