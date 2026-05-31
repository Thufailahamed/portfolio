import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import blogPosts from '@/data/blog-posts';
import { getPostBySlug } from '@/lib/mdx';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: 'Post Not Found' };
  return {
    title: `${post.title} | Thufail Ahamed`,
    description: post.excerpt,
  };
}

const mdxComponents = {
  h1: (props: any) => (
    <h1
      style={{
        color: '#ffffff',
        fontSize: '20px',
        fontWeight: 700,
        fontFamily: "'Inter', sans-serif",
        marginTop: '28px',
        marginBottom: '14px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        paddingBottom: '8px',
      }}
      {...props}
    />
  ),
  h2: (props: any) => (
    <h2
      style={{
        color: '#4e9af1',
        fontSize: '16px',
        fontWeight: 600,
        fontFamily: "'Inter', sans-serif",
        marginTop: '24px',
        marginBottom: '12px',
      }}
      {...props}
    />
  ),
  h3: (props: any) => (
    <h3
      style={{
        color: '#00d4aa',
        fontSize: '14px',
        fontWeight: 600,
        fontFamily: "'Inter', sans-serif",
        marginTop: '20px',
        marginBottom: '10px',
      }}
      {...props}
    />
  ),
  p: (props: any) => (
    <p
      style={{
        color: '#c8ccd4',
        fontSize: '13px',
        lineHeight: 1.75,
        fontFamily: "'Inter', sans-serif",
        fontWeight: 300,
        marginBottom: '16px',
      }}
      {...props}
    />
  ),
  ul: (props: any) => (
    <ul
      style={{
        listStyleType: 'disc',
        paddingLeft: '24px',
        color: '#c8ccd4',
        fontSize: '13px',
        fontFamily: "'Inter', sans-serif",
        fontWeight: 300,
        marginBottom: '16px',
      }}
      {...props}
    />
  ),
  ol: (props: any) => (
    <ol
      style={{
        listStyleType: 'decimal',
        paddingLeft: '24px',
        color: '#c8ccd4',
        fontSize: '13px',
        fontFamily: "'Inter', sans-serif",
        fontWeight: 300,
        marginBottom: '16px',
      }}
      {...props}
    />
  ),
  li: (props: any) => <li style={{ marginBottom: '6px' }} {...props} />,
  code: (props: any) => (
    <code
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '11px',
        color: '#ce9178',
        background: 'rgba(255,255,255,0.04)',
        padding: '2px 6px',
        borderRadius: '3px',
      }}
      {...props}
    />
  ),
  pre: (props: any) => (
    <pre
      className="box-corner-sm"
      style={{
        background: 'rgba(10, 12, 18, 0.7)',
        border: '1px solid rgba(255,255,255,0.06)',
        padding: '16px',
        overflowX: 'auto',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '11px',
        color: '#c8ccd4',
        marginBottom: '20px',
        clipPath:
          'polygon(6px 0%, calc(100% - 6px) 0%, 100% 6px, 100% calc(100% - 6px), calc(100% - 6px) 100%, 6px 100%, 0% calc(100% - 6px), 0% 6px)',
      }}
      {...props}
    />
  ),
  a: (props: any) => (
    <a
      style={{ color: '#4e9af1', textDecoration: 'underline' }}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    />
  ),
};

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const postIndex = blogPosts.findIndex((p) => p.slug === slug);
  const postMetadata = blogPosts[postIndex];

  if (!postMetadata) notFound();

  const postContent = getPostBySlug(slug);
  if (!postContent) notFound();

  const prevPost = postIndex > 0 ? blogPosts[postIndex - 1] : null;
  const nextPost = postIndex < blogPosts.length - 1 ? blogPosts[postIndex + 1] : null;

  return (
    <div style={{ maxWidth: '760px', margin: '0 auto', padding: '24px 20px 60px' }}>
      {/* Breadcrumbs */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '11px',
          color: '#555',
          padding: '8px 0',
          marginBottom: '12px',
        }}
      >
        <Link href="/" style={{ color: '#666', textDecoration: 'none' }}>~</Link>
        <span style={{ color: '#333' }}>/</span>
        <Link href="/blog" style={{ color: '#666', textDecoration: 'none' }}>blog</Link>
        <span style={{ color: '#333' }}>/</span>
        <span style={{ color: '#4e9af1' }}>{postMetadata.slug}</span>
      </div>

      {/* Post header cell */}
      <div className="corner-brackets" style={{ marginBottom: '24px' }}>
        <div
          className="box-corner"
          style={{
            background: 'var(--bg-glass)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid var(--border-subtle)',
            overflow: 'hidden',
          }}
        >
          {/* Cell header */}
          <div
            style={{
              background: 'linear-gradient(135deg, #111320 0%, #161830 100%)',
              padding: '8px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid var(--border-subtle)',
            }}
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '12px',
                fontWeight: 600,
                color: '#4e9af1',
                letterSpacing: '0.5px',
              }}
            >
              In [1]:
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '10px',
                color: '#555',
              }}
            >
              markdown_cell
            </span>
          </div>

          {/* Content */}
          <div
            style={{
              borderLeft: '3px solid var(--accent-blue)',
              padding: '28px 28px',
            }}
          >
            {/* Date & reading time */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                marginBottom: '16px',
              }}
            >
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '11px',
                  color: '#6a9955',
                }}
              >
                {new Date(postMetadata.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '11px',
                  color: '#555',
                }}
              >
                {postMetadata.readingTime}
              </span>
            </div>

            {/* Title */}
            <h1
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '26px',
                fontWeight: 700,
                color: '#ffffff',
                letterSpacing: '-0.5px',
                lineHeight: 1.3,
                marginBottom: '16px',
              }}
            >
              {postMetadata.title}
            </h1>

            {/* Excerpt */}
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '14px',
                color: '#a0a0ab',
                lineHeight: 1.7,
                fontWeight: 300,
                marginBottom: '20px',
              }}
            >
              {postMetadata.excerpt}
            </p>

            {/* Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {postMetadata.tags.map((tag) => (
                <span
                  key={tag}
                  className="box-corner-sm"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '10px',
                    color: 'var(--accent-teal)',
                    background: 'rgba(0, 212, 170, 0.08)',
                    border: '1px solid rgba(0, 212, 170, 0.2)',
                    padding: '3px 10px',
                    fontWeight: 500,
                    letterSpacing: '0.3px',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content cell */}
      <div className="corner-brackets" style={{ marginBottom: '32px' }}>
        <div
          className="box-corner"
          style={{
            background: 'var(--bg-glass)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid var(--border-subtle)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              background: 'linear-gradient(135deg, #111320 0%, #161830 100%)',
              padding: '8px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid var(--border-subtle)',
            }}
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '12px',
                fontWeight: 600,
                color: '#00d4aa',
                letterSpacing: '0.5px',
              }}
            >
              Out [1]:
            </span>
          </div>
          <div
            style={{
              borderLeft: '3px solid var(--accent-teal)',
              background: 'linear-gradient(180deg, #08090d 0%, #0a0c12 100%)',
              padding: '32px 28px',
            }}
          >
            <div style={{ textAlign: 'left' }}>
              <MDXRemote source={postContent.content} components={mdxComponents} />
            </div>
          </div>
        </div>
      </div>

      {/* Prev/Next navigation */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'stretch',
          gap: '16px',
          flexWrap: 'wrap',
        }}
      >
        {prevPost ? (
          <Link
            href={`/blog/${prevPost.slug}`}
            style={{
              textDecoration: 'none',
              color: 'inherit',
              flex: '1 1 200px',
              minWidth: 0,
            }}
          >
            <div
              className="box-corner-sm"
              style={{
                background: 'var(--bg-glass)',
                border: '1px solid var(--border-subtle)',
                padding: '16px 20px',
                transition: 'border-color 0.3s ease',
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '10px',
                  color: '#555',
                  marginBottom: '6px',
                }}
              >
                {'< prev'}
              </div>
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '13px',
                  color: '#e4e4e7',
                  fontWeight: 500,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {prevPost.title}
              </div>
            </div>
          </Link>
        ) : (
          <div style={{ flex: '1 1 200px' }} />
        )}
        {nextPost ? (
          <Link
            href={`/blog/${nextPost.slug}`}
            style={{
              textDecoration: 'none',
              color: 'inherit',
              flex: '1 1 200px',
              minWidth: 0,
              textAlign: 'right',
            }}
          >
            <div
              className="box-corner-sm"
              style={{
                background: 'var(--bg-glass)',
                border: '1px solid var(--border-subtle)',
                padding: '16px 20px',
                transition: 'border-color 0.3s ease',
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '10px',
                  color: '#555',
                  marginBottom: '6px',
                }}
              >
                {'next >'}
              </div>
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '13px',
                  color: '#e4e4e7',
                  fontWeight: 500,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {nextPost.title}
              </div>
            </div>
          </Link>
        ) : (
          <div style={{ flex: '1 1 200px' }} />
        )}
      </div>
    </div>
  );
}
