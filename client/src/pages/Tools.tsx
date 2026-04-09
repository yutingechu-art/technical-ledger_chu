/*
 * Tools.tsx — Section 03: 工作系統 (Logic & Tools)
 * Routes: /tools (index) and /tools/:id (article)
 */

import { useParams } from 'wouter';
import SectionIndex from './SectionIndex';
import ArticlePage from './ArticlePage';
import { getArticlesBySection, getArticleById } from '@/lib/articles';
import NotFound from './NotFound';

const ARTICLES = getArticlesBySection('03');

export function ToolsIndex() {
  return (
    <SectionIndex
      number="03"
      label="工作系統"
      sublabel="Logic & Tools"
      description="如何使用 AI 優化工作、PMP 專案管理的實務筆記、以及如何建立個人知識庫的過程。證明學習自發性與解決問題的工具化思維。"
      articles={ARTICLES}
    />
  );
}

export function ToolsArticle() {
  const params = useParams<{ id: string }>();
  const article = getArticleById(params.id);

  if (!article || article.section !== '03') {
    return <NotFound />;
  }

  return (
    <ArticlePage
      article={article}
      backPath="/tools"
      backLabel="工作系統"
    />
  );
}
