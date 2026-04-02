"use client";

interface CodeSandboxProps {
  height?: string | number;
  hideDevTools?: boolean;
  hideNavigation?: boolean;
  id: string;
  module?: string;
  theme?: "light" | "dark";
  title?: string;
  view?: "editor" | "preview" | "split";
}

export function CodeSandbox({
  id,
  title = "CodeSandbox",
  height = 500,
  view = "split",
  module,
  hideNavigation = false,
  hideDevTools = false,
  theme = "dark",
}: CodeSandboxProps) {
  // Build the embed URL with query parameters
  const params = new URLSearchParams({
    view,
    hidenavigation: hideNavigation ? "1" : "0",
    hidedevtools: hideDevTools ? "1" : "0",
    theme,
  });

  if (module) {
    params.append("module", module);
  }

  const embedUrl = `https://codesandbox.io/embed/${id}?${params.toString()}`;

  return (
    <div className="my-8">
      <iframe
        allow="accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; vr; xr-spatial-tracking"
        className="border border-gray-200 dark:border-gray-700"
        sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
        src={embedUrl}
        style={{
          width: "100%",
          height: typeof height === "number" ? `${height}px` : height,
          border: 0,
          borderRadius: "8px",
          overflow: "hidden",
        }}
        title={title}
      />
    </div>
  );
}

// StackBlitz component for alternative code playground
interface StackBlitzProps {
  file?: string;
  height?: string | number;
  hideNavigation?: boolean;
  id: string;
  theme?: "light" | "dark";
  title?: string;
  view?: "editor" | "preview";
}

export function StackBlitz({
  id,
  title = "StackBlitz",
  height = 500,
  view = "editor",
  file,
  hideNavigation = false,
  theme = "dark",
}: StackBlitzProps) {
  // Build the embed URL
  let embedUrl = `https://stackblitz.com/edit/${id}?embed=1&view=${view}`;

  if (file) {
    embedUrl += `&file=${file}`;
  }

  if (hideNavigation) {
    embedUrl += "&hideNavigation=1";
  }

  if (theme) {
    embedUrl += `&theme=${theme}`;
  }

  return (
    <div className="my-8">
      <iframe
        allow="accelerometer; ambient-light-sensor; camera; encrypted-media; geolocation; gyroscope; hid; microphone; midi; payment; usb; vr; xr-spatial-tracking"
        className="border border-gray-200 dark:border-gray-700"
        sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
        src={embedUrl}
        style={{
          width: "100%",
          height: typeof height === "number" ? `${height}px` : height,
          border: 0,
          borderRadius: "8px",
          overflow: "hidden",
        }}
        title={title}
      />
    </div>
  );
}
