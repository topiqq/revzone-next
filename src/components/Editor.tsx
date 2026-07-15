"use client";

import { Editor as TinyEditor } from "@tinymce/tinymce-react";

export default function Editor({
  value,
  onChange,
}: {
  value: string;
  onChange: (content: string) => void;
}) {
  return (
    <TinyEditor
      tinymceScriptSrc="https://cdn.tiny.cloud/1/s8j3dnddyugrd162bezd2g63dhp4oe8cldt6u5vilk3wyc9o/tinymce/6/tinymce.min.js"
      value={value}
      onEditorChange={onChange}
      init={{
        height: 400,
        plugins:
          "lists link image advlist code table emoticons wordcount",
        toolbar:
          "undo redo | bold italic underline | alignleft aligncenter alignright alignjustify | indent outdent | bullist numlist | link image table | emoticons | code wordcount",
        menubar: "file edit view insert format tools table help",
        branding: false,
        skin: "oxide",
        content_css: "default",
        content_style: `
          body { 
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; 
            font-size: 16px; 
            line-height: 1.6;
            color: #1e293b;
            padding: 20px;
          }
          h1, h2, h3, h4, h5, h6 { 
            font-weight: 600; 
            margin-bottom: 1rem;
            color: #1e293b;
          }
          p { margin-bottom: 1rem; }
          a { color: #667eea; }
        `,
      }}
    />
  );
}
