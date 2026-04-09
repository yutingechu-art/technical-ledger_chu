/*
 * Technical.tsx — Section 01: 技術解構 (Technical Ledger)
 * Routes: /technical (index) and /technical/:id (article)
 */

import { useParams } from 'wouter';
import SectionIndex from './SectionIndex';
import ArticlePage from './ArticlePage';
import { getArticlesBySection, getArticleById } from '@/lib/articles';
import NotFound from './NotFound';

const ARTICLES = getArticlesBySection('01');

export function TechnicalIndex() {
  return (
    <SectionIndex
      number="01"
      label="技術解構"
      sublabel="Technical Ledger"
      description="深度分析技術邊界，直擊商業化痛點。核心問題：在什麼市場條件下，這項技術的邊際成本低於現有解決方案的邊際成本？"
      articles={ARTICLES}
    />
  );
}

export function TechnicalArticle() {
  const params = useParams<{ id: string }>();
  const article = getArticleById(params.id);

  if (!article || article.section !== '01') {
    return <NotFound />;
  }

  return (
    <ArticlePage
      article={article}
      backPath="/technical"
      backLabel="技術解構"
    />
  );
}
