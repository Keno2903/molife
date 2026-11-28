import { media } from './content.js'
import { posts } from './posts.js'

const newsPath = '/aktuelles/'

function PostDate({ date }) {
  const label = new Intl.DateTimeFormat('de-DE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date))

  return <time className="news-date" dateTime={date}>{label}</time>
}

function NewsCards({ heading: Heading = 'h2' }) {
  return (
    <div className="news-grid">
      {posts.map(({ slug, title, date, summary }) => (
        <article className="news-card copy" key={slug}>
          <PostDate date={date} />
          <Heading className="news-card-title"><a href={`${newsPath}${slug}/`}>{title}</a></Heading>
          <p>{summary}</p>
        </article>
      ))}
    </div>
  )
}

export function NewsPreview() {
  return (
    <section className="section news-preview" id="aktuelles" aria-labelledby="news-preview-title">
      <div className="container">
        <div className="news-section-heading">
          <h2 id="news-preview-title">Aktuelles</h2>
          <a href={newsPath}>Alle Beiträge</a>
        </div>
        <NewsCards heading="h3" />
      </div>
    </section>
  )
}

export function NewsIndex() {
  return (
    <section className="section container news-index">
      <h1>Aktuelles</h1>
      <NewsCards />
    </section>
  )
}

export function NewsArticle({ article }) {
  const post = posts.find(({ slug }) => slug === article)

  if (!post) return <NewsIndex />

  return (
    <article className="section container news-article">
      <a className="news-back" href={newsPath}>Alle Beiträge</a>
      <header>
        <div className="news-byline"><PostDate date={post.date} /><span>MO.life</span></div>
        <h1>{post.title}</h1>
        <p className="news-lead">{post.summary}</p>
      </header>
      {post.photo && (
        <figure className="news-photo">
          <img src={media + post.photo.file} alt={post.photo.alt} width={post.photo.width} height={post.photo.height} />
          <figcaption>{post.photo.caption} <a href={post.photo.source}>{post.photo.credit}</a></figcaption>
        </figure>
      )}
      {post.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <div className="news-links">
        {post.links.map(({ href, label, primary }) => (
          <a className={primary ? 'button button-brand' : undefined} href={href} key={href}>{label}</a>
        ))}
      </div>
    </article>
  )
}
