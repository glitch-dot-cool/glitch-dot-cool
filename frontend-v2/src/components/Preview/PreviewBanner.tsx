import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

async function exitPreview() {
  "use server";
  const draft = await draftMode();
  draft.disable();
  redirect("/");
}

export async function PreviewBanner() {
  const { isEnabled } = await draftMode();
  if (!isEnabled) {
    return null;
  }

  return (
    <aside
      role="status"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1000,
        padding: "0.5rem 1rem",
        background: "#191919",
        color: "#e8e8e8",
        fontFamily: "var(--font-roboto-mono), monospace",
        fontSize: "0.85rem",
      }}
    >
      Preview mode is on.{" "}
      <form action={exitPreview} style={{ display: "inline" }}>
        <button
          type="submit"
          style={{
            background: "transparent",
            border: "1px solid #e8e8e8",
            color: "inherit",
            cursor: "pointer",
            padding: "0.15rem 0.5rem",
          }}
        >
          Exit preview
        </button>
      </form>
    </aside>
  );
}
