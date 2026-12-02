"use client";

import { useEffect, useState } from "react";
import {
  Plus,
  Edit3,
  Trash2,
  Save,
  Eye,
  X,
  Lock,
  Unlock,
} from "lucide-react";
import Link from "next/link";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import AdminGate from "../components/AdminGate";

interface Article {
  id: string;
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: string;
  category: string;
  tags: string[];
  coverImage?: string;
  content: string;
  premiumContent?: string;
  isPremium: boolean;
  price?: number;
  status: "draft" | "published";
}

const CATEGORIES = [
  "AI",
  "Cybersecurity",
  "Software Engineering",
  "Web Development",
  "System Design",
  "Databases",
  "Programming",
];

const HAIRLINE_FIGURES = [
  "wells",
  "window",
  "strata",
  "surge",
  "palisade",
  "piles",
  "sieve",
  "ledger",
  "relays",
];

const emptyArticle: Omit<Article, "id"> = {
  slug: "",
  title: "",
  description: "",
  date: new Date().toISOString().split("T")[0],
  readingTime: "5 MIN",
  category: "AI",
  tags: [],
  content: "",
  premiumContent: "",
  isPremium: false,
  price: undefined,
  status: "draft",
};

export default function AdminPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Article | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState<Omit<Article, "id">>(emptyArticle);
  const [tagInput, setTagInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const fetchArticles = () => {
    fetch("/api/articles")
      .then((res) => res.json())
      .then((data) => {
        setArticles(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const handleCreate = () => {
    setFormData(emptyArticle);
    setIsCreating(true);
    setEditing(null);
  };

  const handleEdit = (article: Article) => {
    setFormData({ ...article });
    setEditing(article);
    setIsCreating(false);
  };

  const handleCancel = () => {
    setEditing(null);
    setIsCreating(false);
    setFormData(emptyArticle);
    setMessage("");
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage("");

    try {
      const method = editing ? "PUT" : "POST";
      const url = editing ? `/api/articles/${editing.id}` : "/api/articles";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setMessage(editing ? "Article updated!" : "Article created!");
        fetchArticles();
        setTimeout(() => {
          setEditing(null);
          setIsCreating(false);
          setFormData(emptyArticle);
          setMessage("");
        }, 1500);
      } else {
        setMessage("Error saving article");
      }
    } catch {
      setMessage("Error saving article");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this article?")) return;

    try {
      const response = await fetch(`/api/articles/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        fetchArticles();
      }
    } catch {
      // Handle error
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData({
        ...formData,
        tags: [...formData.tags, tagInput.trim()],
      });
      setTagInput("");
    }
  };

  const handleRemoveTag = (tag: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter((t) => t !== tag),
    });
  };

  const autoSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  };

  const isEditing = editing !== null || isCreating;

  return (
    <AdminGate>
    <main className="relative min-h-screen bg-background overflow-x-hidden">
      <Navigation />

      <div className="relative z-10 pt-24 pb-24 px-6 lg:px-12">
        <div className="max-w-[1200px] mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <div>
              <span className="font-mono text-xs text-muted-foreground tracking-widest block mb-2">
                {'// ADMIN'}
              </span>
              <h1 className="font-mono text-2xl md:text-3xl text-foreground">
                <span className="text-lime">MANAGE</span>
                <span className="text-foreground"> ARTICLES</span>
              </h1>
            </div>
            {!isEditing && (
              <button
                onClick={handleCreate}
                className="bg-lime text-lime-foreground font-mono text-xs tracking-widest px-4 py-2 hover:bg-lime-hover transition-colors flex items-center gap-2"
              >
                <Plus size={14} />
                NEW_ARTICLE( )
              </button>
            )}
          </div>

          {/* Message */}
          {message && (
            <div className="mb-6 p-4 border border-lime/30 bg-lime/5">
              <span className="font-mono text-xs text-lime tracking-widest">
                {message}
              </span>
            </div>
          )}

          {/* Editor */}
          {isEditing && (
            <div className="mb-12 border border-border bg-card p-6 lg:p-8">
              <div className="flex items-center justify-between mb-8">
                <span className="font-mono text-xs text-muted-foreground tracking-widest">
                  {editing ? "EDIT_ARTICLE( )" : "CREATE_ARTICLE( )"}
                </span>
                <button
                  onClick={handleCancel}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6">
                {/* Title */}
                <div>
                  <label className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2">
                    TITLE:
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => {
                      const title = e.target.value;
                      setFormData({
                        ...formData,
                        title,
                        slug: formData.slug || autoSlug(title),
                      });
                    }}
                    className="w-full bg-background border border-border text-foreground font-mono text-sm px-4 py-3 focus:outline-none focus:border-lime transition-colors"
                    placeholder="Article title..."
                  />
                </div>

                {/* Slug */}
                <div>
                  <label className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2">
                    SLUG:
                  </label>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) =>
                      setFormData({ ...formData, slug: e.target.value })
                    }
                    className="w-full bg-background border border-border text-foreground font-mono text-sm px-4 py-3 focus:outline-none focus:border-lime transition-colors"
                    placeholder="article-slug"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2">
                    DESCRIPTION:
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    rows={2}
                    className="w-full bg-background border border-border text-foreground font-mono text-sm px-4 py-3 focus:outline-none focus:border-lime transition-colors resize-none"
                    placeholder="Short description..."
                  />
                </div>

                {/* Date & Category Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2">
                      DATE:
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) =>
                        setFormData({ ...formData, date: e.target.value })
                      }
                      className="w-full bg-background border border-border text-foreground font-mono text-sm px-4 py-3 focus:outline-none focus:border-lime transition-colors"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2">
                      CATEGORY:
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                      }
                      className="w-full bg-background border border-border text-foreground font-mono text-sm px-4 py-3 focus:outline-none focus:border-lime transition-colors"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <label className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2">
                    TAGS:
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleAddTag();
                        }
                      }}
                      className="flex-1 bg-background border border-border text-foreground font-mono text-sm px-4 py-2 focus:outline-none focus:border-lime transition-colors"
                      placeholder="Add tag..."
                    />
                    <button
                      onClick={handleAddTag}
                      className="bg-border text-foreground font-mono text-xs px-4 py-2 hover:bg-border-strong transition-colors"
                    >
                      ADD
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] text-muted-foreground px-2 py-1 border border-border flex items-center gap-2"
                      >
                        {tag}
                        <button
                          onClick={() => handleRemoveTag(tag)}
                          className="text-muted-foreground hover:text-lime"
                        >
                          <X size={10} />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Cover Figure / Image */}
                <div>
                  <label className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2">
                    COVER (HAIRLINE FIGURE OR IMAGE PATH):
                  </label>
                  <input
                    type="text"
                    value={formData.coverImage ?? ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        coverImage: e.target.value,
                      })
                    }
                    list="hairline-figure-options"
                    className="w-full bg-background border border-border text-foreground font-mono text-sm px-4 py-3 focus:outline-none focus:border-lime transition-colors"
                    placeholder="/hairline/hairline-wells.html"
                  />
                  <datalist id="hairline-figure-options">
                    {HAIRLINE_FIGURES.map((n) => (
                      <option key={n} value={`/hairline/hairline-${n}.html`} />
                    ))}
                  </datalist>
                  <p className="font-mono text-[10px] text-muted-foreground mt-2">
                    {'// .html paths render as interactive figures; images render as covers; empty = none'}
                  </p>
                </div>

                {/* Premium Toggle */}
                <div className="flex items-center gap-4 p-4 border border-border">
                  <button
                    onClick={() =>
                      setFormData({ ...formData, isPremium: !formData.isPremium })
                    }
                    className={`flex items-center gap-2 font-mono text-xs tracking-widest transition-colors ${
                      formData.isPremium
                        ? "text-lime"
                        : "text-muted-foreground"
                    }`}
                  >
                    {formData.isPremium ? (
                      <Lock size={14} />
                    ) : (
                      <Unlock size={14} />
                    )}
                    {formData.isPremium ? "PREMIUM" : "FREE"}
                  </button>
                  {formData.isPremium && (
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-muted-foreground">
                        PRICE: $
                      </span>
                      <input
                        type="number"
                        value={formData.price || ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            price: parseInt(e.target.value) || undefined,
                          })
                        }
                        className="w-20 bg-background border border-border text-foreground font-mono text-sm px-3 py-1 focus:outline-none focus:border-lime transition-colors"
                        placeholder="0"
                        min={0}
                      />
                    </div>
                  )}
                </div>

                {/* Status */}
                <div>
                  <label className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2">
                    STATUS:
                  </label>
                  <div className="flex gap-4">
                    {(["draft", "published"] as const).map((status) => (
                      <button
                        key={status}
                        onClick={() =>
                          setFormData({ ...formData, status })
                        }
                        className={`font-mono text-xs tracking-widest px-4 py-2 border transition-all ${
                          formData.status === status
                            ? "bg-lime/10 border-lime text-lime"
                            : "border-border text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {status.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Content (Markdown) */}
                <div>
                  <label className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2">
                    CONTENT (MARKDOWN):
                  </label>
                  <textarea
                    value={formData.content}
                    onChange={(e) =>
                      setFormData({ ...formData, content: e.target.value })
                    }
                    rows={20}
                    className="w-full bg-background border border-border text-foreground font-mono text-sm px-4 py-3 focus:outline-none focus:border-lime transition-colors resize-y leading-relaxed"
                    placeholder="Write your article in Markdown..."
                  />
                </div>

                {/* Premium Content */}
                {formData.isPremium && (
                  <div>
                    <label className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2">
                      PREMIUM_CONTENT (MARKDOWN):
                    </label>
                    <textarea
                      value={formData.premiumContent || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          premiumContent: e.target.value,
                        })
                      }
                      rows={15}
                      className="w-full bg-background border border-lime/20 text-foreground font-mono text-sm px-4 py-3 focus:outline-none focus:border-lime transition-colors resize-y leading-relaxed"
                      placeholder="Premium content (locked behind paywall)..."
                    />
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-4 pt-4 border-t border-border">
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className="bg-lime text-lime-foreground font-mono text-xs tracking-widest px-6 py-3 hover:bg-lime-hover transition-colors flex items-center gap-2 disabled:opacity-50"
                  >
                    <Save size={14} />
                    {saving ? "SAVING..." : "SAVE( )"}
                  </button>
                  <button
                    onClick={handleCancel}
                    className="border border-border text-muted-foreground font-mono text-xs tracking-widest px-6 py-3 hover:text-foreground hover:border-border-strong transition-colors"
                  >
                    CANCEL( )
                  </button>
                  {editing && (
                    <Link
                      href={`/${editing.slug}`}
                      className="border border-border text-muted-foreground font-mono text-xs tracking-widest px-6 py-3 hover:text-lime hover:border-lime/30 transition-colors flex items-center gap-2"
                    >
                      <Eye size={14} />
                      PREVIEW( )
                    </Link>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Articles List */}
          {!isEditing && (
            <div>
              {loading ? (
                <div className="text-center py-16">
                  <span className="font-mono text-xs text-muted-foreground tracking-widest animate-pulse">
                    LOADING( )...
                  </span>
                </div>
              ) : articles.length === 0 ? (
                <div className="text-center py-16 border border-border">
                  <span className="font-mono text-xs text-muted-foreground tracking-widest">
                    NO_ARTICLES_YET( )
                  </span>
                </div>
              ) : (
                <div className="space-y-px bg-border">
                  {articles.map((article) => (
                    <div
                      key={article.id}
                      className="bg-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2">
                          <span
                            className={`font-mono text-[10px] tracking-widest px-2 py-0.5 ${
                              article.status === "published"
                                ? "text-lime bg-lime/10"
                                : "text-muted-foreground bg-border"
                            }`}
                          >
                            {article.status.toUpperCase()}
                          </span>
                          <span className="font-mono text-[10px] text-muted-foreground">
                            {article.category}
                          </span>
                          {article.isPremium && (
                            <span className="font-mono text-[10px] text-lime flex items-center gap-1">
                              <Lock size={10} />
                              ${article.price || 0}
                            </span>
                          )}
                        </div>
                        <h3 className="font-mono text-sm text-foreground truncate">
                          {article.title}
                        </h3>
                        <div className="flex items-center gap-4 mt-1">
                          <span className="font-mono text-[10px] text-muted-foreground">
                            {article.date}
                          </span>
                          <span className="font-mono text-[10px] text-muted-foreground">
                            {article.readingTime}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Link
                          href={`/${article.slug}`}
                          className="text-muted-foreground hover:text-lime transition-colors p-2"
                        >
                          <Eye size={16} />
                        </Link>
                        <button
                          onClick={() => handleEdit(article)}
                          className="text-muted-foreground hover:text-foreground transition-colors p-2"
                        >
                          <Edit3 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(article.id)}
                          className="text-muted-foreground hover:text-red-400 transition-colors p-2"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
    </AdminGate>
  );
}
