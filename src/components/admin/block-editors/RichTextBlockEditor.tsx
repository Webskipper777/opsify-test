import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import { useEffect } from "react";
import { BlockEditorProps } from "./types";
import { Button } from "@/components/ui/button";
import { Bold, Italic, List, ListOrdered, Heading2, Heading3, Link as LinkIcon, Undo, Redo } from "lucide-react";
import TypographyOverrideEditor from "../TypographyOverrideEditor";

const MenuBar = ({ editor }: { editor: any }) => {
  if (!editor) return null;

  const setLink = () => {
    const url = window.prompt("URL:", editor.getAttributes("link").href || "https://");
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url, target: "_blank" }).run();
  };

  return (
    <div className="flex flex-wrap gap-1 border-b border-border p-2 bg-muted/30 rounded-t-md">
      <Button type="button" variant={editor.isActive("bold") ? "secondary" : "ghost"} size="icon" className="h-7 w-7" onClick={() => editor.chain().focus().toggleBold().run()}><Bold className="h-3.5 w-3.5" /></Button>
      <Button type="button" variant={editor.isActive("italic") ? "secondary" : "ghost"} size="icon" className="h-7 w-7" onClick={() => editor.chain().focus().toggleItalic().run()}><Italic className="h-3.5 w-3.5" /></Button>
      <Button type="button" variant={editor.isActive("heading", { level: 2 }) ? "secondary" : "ghost"} size="icon" className="h-7 w-7" onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}><Heading2 className="h-3.5 w-3.5" /></Button>
      <Button type="button" variant={editor.isActive("heading", { level: 3 }) ? "secondary" : "ghost"} size="icon" className="h-7 w-7" onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}><Heading3 className="h-3.5 w-3.5" /></Button>
      <Button type="button" variant={editor.isActive("bulletList") ? "secondary" : "ghost"} size="icon" className="h-7 w-7" onClick={() => editor.chain().focus().toggleBulletList().run()}><List className="h-3.5 w-3.5" /></Button>
      <Button type="button" variant={editor.isActive("orderedList") ? "secondary" : "ghost"} size="icon" className="h-7 w-7" onClick={() => editor.chain().focus().toggleOrderedList().run()}><ListOrdered className="h-3.5 w-3.5" /></Button>
      <Button type="button" variant={editor.isActive("link") ? "secondary" : "ghost"} size="icon" className="h-7 w-7" onClick={setLink}><LinkIcon className="h-3.5 w-3.5" /></Button>
      <div className="flex-1" />
      <Button type="button" variant="ghost" size="icon" className="h-7 w-7" onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()}><Undo className="h-3.5 w-3.5" /></Button>
      <Button type="button" variant="ghost" size="icon" className="h-7 w-7" onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()}><Redo className="h-3.5 w-3.5" /></Button>
    </div>
  );
};

const RichTextBlockEditor = ({ block, onChange }: BlockEditorProps) => {
  const d = block.data;

  const editor = useEditor({
    extensions: [
      StarterKit,
      Link.configure({ openOnClick: false, HTMLAttributes: { target: "_blank", rel: "noopener noreferrer" } }),
    ],
    content: d.html || "",
    onUpdate: ({ editor }) => {
      onChange({ ...d, html: editor.getHTML() });
    },
  });

  useEffect(() => {
    if (editor && d.html && editor.getHTML() !== d.html) {
      editor.commands.setContent(d.html);
    }
  }, [d.html, editor]);

  return (
    <div className="space-y-2">
      <div className="border border-border rounded-md overflow-hidden">
        <MenuBar editor={editor} />
        <EditorContent
          editor={editor}
          className="prose prose-sm max-w-none p-3 min-h-[200px] focus-within:outline-none [&_.tiptap]:outline-none [&_.tiptap]:min-h-[200px] [&_a]:text-primary [&_a]:underline"
        />
      </div>
      <TypographyOverrideEditor
        typography={d.typography}
        onChange={(t) => onChange({ ...d, typography: t })}
        fields={["font_family", "font_size_normal"]}
      />
    </div>
  );
};

export default RichTextBlockEditor;
