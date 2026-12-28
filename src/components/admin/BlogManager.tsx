import React, { useState, useEffect, useRef } from 'react';
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  ArrowLeft,
  Save,
  Eye,
  PenLine,
  Heading2,
  Heading3,
  Bold,
  List,
  ListOrdered,
  FileText,
  Calendar,
  Clock
} from 'lucide-react';
import { BlogPost, MediaAsset } from '../../types';
import { SafeImage } from '../SafeImage';
import { MediaPicker } from './MediaPicker';

interface BlogManagerProps {
  blogPosts: BlogPost[];
  onAddBlogPost: (post: BlogPost) => void;
  onUpdateBlogPost: (post: BlogPost) => void;
  onDeleteBlogPost: (id: string) => void;
  onNotify: (msg: string) => void;
  startCreateTrigger?: number;
  mediaAssets?: MediaAsset[];
  onAssetUploaded?: (asset: MediaAsset) => void;
}

const BLOG_CATEGORIES = [
  'Ores & Metallurgy',
  'Industrial Minerals',
  'Global Trade & Logistics',
  'Biomass & Energy',
  'Quality & Inspection',
  'Market Insights'
];

const createEmptyArticle = (): BlogPost => ({
  id: `blog-${Date.now()}`,
  title: '',
  slug: '',
  category: 'Ores & Metallurgy',
  author: 'Rich-Mount Export Desk',
  authorRole: 'Technical & Trade Team',
  publishedDate: new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }),
  readTime: '5 min read',
  image: '/assets/images/hero-maritime-export-port.jpg',
  excerpt: '',
  content: '',
  isPublished: true,
  tags: ['Minerals', 'Export']
});

export const BlogManager: React.FC<BlogManagerProps> = ({
  blogPosts,
  onAddBlogPost,
  onUpdateBlogPost,
  onDeleteBlogPost,
  onNotify,
  startCreateTrigger = 0,
  mediaAssets,
  onAssetUploaded
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [isNewPost, setIsNewPost] = useState(false);
  const [tagsText, setTagsText] = useState('');
  const [editorView, setEditorView] = useState<'write' | 'preview'>('write');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (startCreateTrigger > 0) {
      const fresh = createEmptyArticle();
      setIsNewPost(true);
      setEditingPost(fresh);
      setTagsText(fresh.tags.join(', '));
      setEditorView('write');
    }
  }, [startCreateTrigger]);

  const filteredPosts = blogPosts.filter((p) => {
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'published' && p.isPublished) ||
      (statusFilter === 'draft' && !p.isPublished);
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const openCreate = () => {
    const fresh = createEmptyArticle();
    setIsNewPost(true);
    setEditingPost(fresh);
    setTagsText(fresh.tags.join(', '));
    setEditorView('write');
  };

  const openEdit = (post: BlogPost) => {
    setIsNewPost(false);
    setEditingPost({ ...post });
    setTagsText((post.tags || []).join(', '));
    setEditorView('write');
  };

  // Clickable formatting helper so non-technical users don't need to know Markdown
  const insertSnippet = (snippet: string) => {
    if (!editingPost) return;
    const el = textareaRef.current;
    const current = editingPost.content || '';
    if (el) {
      const start = el.selectionStart ?? current.length;
      const end = el.selectionEnd ?? current.length;
      const updated = current.slice(0, start) + snippet + current.slice(end);
      setEditingPost({ ...editingPost, content: updated });
      setTimeout(() => {
        el.focus();
        const cursor = start + snippet.length;
        el.setSelectionRange(cursor, cursor);
      }, 0);
    } else {
      setEditingPost({ ...editingPost, content: current + snippet });
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost || !editingPost.title.trim()) return;

    const cleanTitle = editingPost.title.trim();
    const wordCount = (editingPost.content || '').trim().split(/\s+/).filter(Boolean).length;
    const autoReadTime = `${Math.max(2, Math.ceil(wordCount / 180))} min read`;

    const savedPost: BlogPost = {
      ...editingPost,
      id: isNewPost ? `blog-${Date.now()}` : editingPost.id,
      title: cleanTitle,
      slug: cleanTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, ''),
      excerpt:
        editingPost.excerpt.trim() ||
        (editingPost.content || '').replace(/[#*`]/g, '').slice(0, 150) + '...',
      readTime: editingPost.readTime.trim() || autoReadTime,
      tags: tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
    };

    if (isNewPost) {
      onAddBlogPost(savedPost);
      onNotify(
        savedPost.isPublished
          ? `Published new article "${savedPost.title}".`
          : `Saved draft "${savedPost.title}".`
      );
    } else {
      onUpdateBlogPost(savedPost);
      onNotify(`Saved updates to "${savedPost.title}".`);
    }

    setEditingPost(null);
    setIsNewPost(false);
  };

  const handleTogglePublish = (post: BlogPost) => {
    const updated = { ...post, isPublished: !post.isPublished };
    onUpdateBlogPost(updated);
    onNotify(
      updated.isPublished
        ? `"${post.title}" is now visible on your website.`
        : `"${post.title}" moved to Drafts.`
    );
  };

  // Simple readable preview renderer
  const renderPreviewBlocks = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      const trimmed = line.trim();
      if (!trimmed) return <div key={idx} className="h-3" />;
      if (trimmed.startsWith('## ')) {
        return (
          <h3 key={idx} className="text-lg font-bold text-[#314832] pt-3">
            {trimmed.replace(/^##\s+/, '')}
          </h3>
        );
      }
      if (trimmed.startsWith('### ')) {
        return (
          <h4 key={idx} className="text-base font-bold text-[#3A2B25] pt-2">
            {trimmed.replace(/^###\s+/, '')}
          </h4>
        );
      }
      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        return (
          <li key={idx} className="ml-5 list-disc text-sm text-[#5D3D30] leading-relaxed">
            {trimmed.slice(2).replace(/\*\*(.*?)\*\*/g, '$1')}
          </li>
        );
      }
      return (
        <p key={idx} className="text-sm text-[#5D3D30] leading-relaxed">
          {trimmed.replace(/\*\*(.*?)\*\*/g, '$1')}
        </p>
      );
    });
  };

  // =====================================================
  // ARTICLE STUDIO (WRITE & LIVE PREVIEW)
  // =====================================================
  if (editingPost) {
    return (
      <form onSubmit={handleSave} className="space-y-6 animate-fadeIn max-w-5xl">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E4DACB]">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setEditingPost(null)}
              className="w-9 h-9 rounded-lg border border-[#DFD2C0] bg-white hover:bg-[#FAF8F5] flex items-center justify-center text-[#5D3D30] cursor-pointer shrink-0"
              aria-label="Back to articles"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h2 className="text-xl font-bold text-[#3A2B25]">
                {isNewPost ? 'Write New Article' : 'Edit Article'}
              </h2>
              <p className="text-xs text-[#5D3D30]/75">
                Use the Write and Preview tabs to check how your article will appear to readers.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-end sm:self-auto">
            <div className="inline-flex items-center p-1 bg-[#F3EDE4] rounded-lg">
              <button
                type="button"
                onClick={() => setEditorView('write')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                  editorView === 'write'
                    ? 'bg-white text-[#314832] shadow-2xs'
                    : 'text-[#5D3D30]/80 hover:text-[#3A2B25]'
                }`}
              >
                <PenLine className="w-3.5 h-3.5" />
                <span>Write</span>
              </button>
              <button
                type="button"
                onClick={() => setEditorView('preview')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                  editorView === 'preview'
                    ? 'bg-white text-[#314832] shadow-2xs'
                    : 'text-[#5D3D30]/80 hover:text-[#3A2B25]'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Live Preview</span>
              </button>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-bold text-white bg-[#314832] hover:bg-[#5D3D30] rounded-lg cursor-pointer"
            >
              <Save className="w-4 h-4 text-[#E0B46A]" />
              <span>{editingPost.isPublished ? 'Save & Publish' : 'Save Draft'}</span>
            </button>
          </div>
        </div>

        {editorView === 'preview' ? (
          <div className="bg-white rounded-xl border border-[#E4DACB] overflow-hidden max-w-3xl mx-auto">
            <div className="h-64 bg-[#F3EDE4] overflow-hidden">
              <SafeImage
                src={editingPost.image}
                alt={editingPost.title || 'Article preview'}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#5D3D30]/75">
                <span className="font-semibold text-[#955D3F]">{editingPost.category}</span>
                <span>·</span>
                <span>{editingPost.publishedDate}</span>
                <span>·</span>
                <span>{editingPost.readTime}</span>
              </div>
              <h1 className="text-2xl font-extrabold text-[#3A2B25] leading-tight">
                {editingPost.title || 'Untitled Article'}
              </h1>
              {editingPost.excerpt && (
                <p className="text-sm text-[#5D3D30] border-l-2 border-[#C18A3D] pl-3.5 italic">
                  {editingPost.excerpt}
                </p>
              )}
              <div className="pt-3 border-t border-[#E4DACB] space-y-2">
                {editingPost.content ? (
                  renderPreviewBlocks(editingPost.content)
                ) : (
                  <p className="text-xs text-[#5D3D30]/60">Start writing in the Write tab to see your preview here.</p>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Article Headline & Metadata */}
            <div className="bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                  Article Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={editingPost.title}
                  onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                  placeholder="e.g. How to Evaluate Iron Ore Fe Grade Before Bulk Shipment"
                  className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-base font-semibold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                  Short Summary (Shown on the Blog Cards)
                </label>
                <textarea
                  rows={2}
                  value={editingPost.excerpt}
                  onChange={(e) => setEditingPost({ ...editingPost, excerpt: e.target.value })}
                  placeholder="A quick 1–2 sentence summary to encourage visitors to read the full article..."
                  className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-sm text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
                <div>
                  <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">Topic</label>
                  <select
                    value={editingPost.category}
                    onChange={(e) => setEditingPost({ ...editingPost, category: e.target.value })}
                    className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                  >
                    {BLOG_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">Author</label>
                  <input
                    type="text"
                    value={editingPost.author}
                    onChange={(e) => setEditingPost({ ...editingPost, author: e.target.value })}
                    className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                    Estimated Read Time
                  </label>
                  <input
                    type="text"
                    value={editingPost.readTime}
                    onChange={(e) => setEditingPost({ ...editingPost, readTime: e.target.value })}
                    placeholder="e.g. 5 min read"
                    className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                    Keywords / Tags
                  </label>
                  <input
                    type="text"
                    value={tagsText}
                    onChange={(e) => setTagsText(e.target.value)}
                    placeholder="Iron Ore, Export, FOB"
                    className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                  />
                </div>
              </div>
            </div>

            {/* Cover Photo */}
            <div className="bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6">
              <MediaPicker
                label="Cover Photo"
                helperText="Select an industrial photo from the library or upload a custom banner image."
                value={editingPost.image}
                onChange={(url) => setEditingPost({ ...editingPost, image: url })}
                mediaAssets={mediaAssets}
                onAssetUploaded={onAssetUploaded}
              />
            </div>

            {/* Content Editor with Formatting Buttons */}
            <div className="bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <label className="block text-sm font-bold text-[#3A2B25]">
                    Article Body <span className="text-red-500">*</span>
                  </label>
                  <p className="text-xs text-[#5D3D30]/75">
                    Click the buttons below to insert headings, bold highlights, or bullet lists automatically.
                  </p>
                </div>
              </div>

              {/* Simple Formatting Toolbar */}
              <div className="flex flex-wrap items-center gap-1.5 p-2 bg-[#FAF8F5] border border-[#E4DACB] rounded-lg">
                <button
                  type="button"
                  onClick={() => insertSnippet('\n\n## Section Heading\n')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white hover:bg-[#F3EDE4] border border-[#DFD2C0] rounded text-xs font-semibold text-[#5D3D30] cursor-pointer"
                >
                  <Heading2 className="w-3.5 h-3.5 text-[#314832]" />
                  <span>Heading</span>
                </button>
                <button
                  type="button"
                  onClick={() => insertSnippet('\n\n### Subheading\n')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white hover:bg-[#F3EDE4] border border-[#DFD2C0] rounded text-xs font-semibold text-[#5D3D30] cursor-pointer"
                >
                  <Heading3 className="w-3.5 h-3.5 text-[#314832]" />
                  <span>Subheading</span>
                </button>
                <button
                  type="button"
                  onClick={() => insertSnippet(' **Important Text** ')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white hover:bg-[#F3EDE4] border border-[#DFD2C0] rounded text-xs font-semibold text-[#5D3D30] cursor-pointer"
                >
                  <Bold className="w-3.5 h-3.5 text-[#314832]" />
                  <span>Bold</span>
                </button>
                <button
                  type="button"
                  onClick={() => insertSnippet('\n- First point\n- Second point\n')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white hover:bg-[#F3EDE4] border border-[#DFD2C0] rounded text-xs font-semibold text-[#5D3D30] cursor-pointer"
                >
                  <List className="w-3.5 h-3.5 text-[#314832]" />
                  <span>Bullet List</span>
                </button>
                <button
                  type="button"
                  onClick={() => insertSnippet('\n1. Step one\n2. Step two\n')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white hover:bg-[#F3EDE4] border border-[#DFD2C0] rounded text-xs font-semibold text-[#5D3D30] cursor-pointer"
                >
                  <ListOrdered className="w-3.5 h-3.5 text-[#314832]" />
                  <span>Numbered List</span>
                </button>
              </div>

              <textarea
                ref={textareaRef}
                required
                rows={12}
                value={editingPost.content}
                onChange={(e) => setEditingPost({ ...editingPost, content: e.target.value })}
                placeholder="Start writing your market report, buyer guide, or company update here..."
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-4 py-3 text-sm leading-relaxed text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />

              {/* Visibility Toggle */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#E4DACB]">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingPost.isPublished}
                    onChange={(e) =>
                      setEditingPost({ ...editingPost, isPublished: e.target.checked })
                    }
                    className="w-4 h-4 accent-[#314832] rounded"
                  />
                  <div>
                    <span className="block text-xs font-bold text-[#3A2B25]">
                      Publish live on the website
                    </span>
                    <span className="block text-[11px] text-[#5D3D30]/75">
                      Uncheck to keep this article hidden as a private draft.
                    </span>
                  </div>
                </label>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setEditingPost(null)}
                    className="px-4 py-2 text-xs font-semibold text-[#5D3D30] bg-white border border-[#DFD2C0] hover:bg-[#FAF8F5] rounded-lg cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-bold text-white bg-[#314832] hover:bg-[#5D3D30] rounded-lg cursor-pointer"
                  >
                    <Save className="w-4 h-4 text-[#E0B46A]" />
                    <span>{editingPost.isPublished ? 'Save & Publish' : 'Save Draft'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </form>
    );
  }

  // =====================================================
  // ARTICLES LIST VIEW
  // =====================================================
  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#3A2B25]">Market Blog</h2>
          <p className="text-sm text-[#5D3D30]/75 mt-0.5">
            Publish, edit, or hide articles shown in the &ldquo;Market Blog&rdquo; section of your website.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 bg-[#314832] hover:bg-[#5D3D30] text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
        >
          <Plus className="w-4 h-4 text-[#E0B46A]" />
          <span>Write New Article</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-[#E4DACB]">
        <div className="flex items-center gap-1">
          {(
            [
              { id: 'all', label: 'All Articles', count: blogPosts.length },
              {
                id: 'published',
                label: 'Published',
                count: blogPosts.filter((p) => p.isPublished).length
              },
              {
                id: 'draft',
                label: 'Drafts',
                count: blogPosts.filter((p) => !p.isPublished).length
              }
            ] as const
          ).map((tab) => {
            const active = statusFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#314832] text-white'
                    : 'text-[#5D3D30] hover:bg-[#F3EDE4] hover:text-[#3A2B25]'
                }`}
              >
                {tab.label}{' '}
                <span className={`font-mono tabular-nums ml-1 ${active ? 'text-[#E0B46A]' : 'text-[#5D3D30]/60'}`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-[#955D3F] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles..."
            className="w-full bg-[#FAF8F5] border border-[#E4DACB] rounded-lg pl-9 pr-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:bg-white"
          />
        </div>
      </div>

      {/* Article Cards */}
      {filteredPosts.length === 0 ? (
        <div className="bg-white rounded-xl border border-[#E4DACB] p-12 text-center space-y-2">
          <FileText className="w-8 h-8 text-[#DFD2C0] mx-auto" />
          <p className="text-sm font-semibold text-[#5D3D30]">No articles found</p>
          <p className="text-xs text-[#5D3D30]/75">
            Click &ldquo;Write New Article&rdquo; to publish your first guide or company update.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-xl border border-[#E4DACB] p-4 flex flex-col sm:flex-row items-start gap-4"
            >
              <div className="w-full sm:w-40 h-28 rounded-lg overflow-hidden bg-[#F3EDE4] shrink-0 border border-[#E4DACB]">
                <SafeImage
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-[#955D3F]">{post.category}</span>
                  <span className="text-[#DFD2C0]">·</span>
                  <span
                    className={`font-semibold px-2 py-0.5 rounded border text-[11px] ${
                      post.isPublished
                        ? 'text-[#314832] bg-[#314832]/10 border-[#314832]/25'
                        : 'text-[#955D3F] bg-[#C18A3D]/15 border-[#C18A3D]/35'
                    }`}
                  >
                    {post.isPublished ? 'Published' : 'Draft'}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#3A2B25] leading-snug">{post.title}</h3>
                <p className="text-xs text-[#5D3D30]/80 line-clamp-2">{post.excerpt}</p>

                <div className="flex flex-wrap items-center gap-4 pt-1 text-[11px] text-[#5D3D30]/75">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#955D3F]" />
                    {post.publishedDate}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#955D3F]" />
                    {post.readTime}
                  </span>
                  <span>By {post.author}</span>
                </div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-2 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#E4DACB] shrink-0">
                {confirmDeleteId === post.id ? (
                  <div className="flex items-center gap-1.5 bg-red-50 border border-red-200 px-2.5 py-1.5 rounded-lg text-xs">
                    <span className="font-semibold text-red-700">Delete?</span>
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteBlogPost(post.id);
                        setConfirmDeleteId(null);
                        onNotify(`Deleted article "${post.title}".`);
                      }}
                      className="px-2 py-0.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded cursor-pointer"
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="px-2 py-0.5 bg-white border border-[#DFD2C0] text-[#5D3D30] font-semibold rounded cursor-pointer"
                    >
                      No
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(post)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#314832] bg-white border border-[#DFD2C0] hover:border-[#C18A3D] px-3 py-1.5 rounded-lg cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(post.id)}
                        className="p-1.5 text-[#5D3D30]/60 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                        aria-label={`Delete ${post.title}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleTogglePublish(post)}
                      className="text-[11px] font-semibold text-[#5D3D30] hover:text-[#314832] underline cursor-pointer"
                    >
                      {post.isPublished ? 'Unpublish to Draft' : 'Publish Now'}
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
