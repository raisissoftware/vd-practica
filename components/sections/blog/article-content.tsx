import React from "react";

interface ArticleContentProps {
  contentHtml: string;
}

export function ArticleContent({ contentHtml }: ArticleContentProps) {
  return (
    <article className="mx-auto max-w-3xl px-4 md:px-6">
      <div 
        className="prose prose-lg max-w-none 
          break-words [word-break:break-word]
          text-[#3B352F]
          prose-headings:font-heading prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-[#3B352F]
          prose-a:text-[#7FA34A] hover:prose-a:text-[#7FA34A]/80
          prose-img:rounded-2xl prose-img:shadow-sm
          prose-blockquote:border-l-[#F7B44A] prose-blockquote:bg-[#FFF3D6]/50 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:not-italic prose-blockquote:text-[#3B352F]
          prose-p:leading-relaxed prose-p:break-words prose-p:text-[#3B352F]
          prose-strong:text-[#3B352F] prose-li:text-[#3B352F]
          marker:text-[#7FA34A]"
        dangerouslySetInnerHTML={{ __html: contentHtml }}
      />
    </article>
  );
}
