/*
 * Field.tsx — Section 02: 產業觀察 (Field Reports)
 * Routes: /field (index) and /field/:id (article)
 */

import { useParams } from 'wouter';
import SectionIndex from './SectionIndex';
import ArticlePage from './ArticlePage';
import { getArticlesBySection, getArticleById } from '@/lib/articles';
import NotFound from './NotFound';

const ARTICLES = getArticlesBySection('02');

export function FieldIndex() {
  return (
    <SectionIndex
      number="02"
      label="產業觀察"
      sublabel="Field Reports"
      description="以展會（MEDICA, BIO）或市場調研為核心，重點在於觀察到的市場缺口與競爭對手的策略邏輯。展現 BD 敏銳度與資訊篩選能力。"
      articles={ARTICLES}
    />
  );
}

export function FieldArticle() {
  const params = useParams<{ id: string }>();
  const article = getArticleById(params.id);

  if (!article || article.section !== '02') {
    return <NotFound />;
  }

  return (
    <ArticlePage
      article={article}
      backPath="/field"
      backLabel="產業觀察"
    />
  );
}
