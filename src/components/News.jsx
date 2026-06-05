import { siteContent } from '../data/siteContent';
import SectionHeader from './SectionHeader';
import ScrollReveal from './ScrollReveal';
import { TablerIcon } from '../utils/icons';

export default function News() {
  const { news } = siteContent;

  return (
    <section className="section news" id="news">
      <div className="site-inner">
        <SectionHeader tag={news.tag} title={news.title} />
        <div className="news-grid">
          {news.stories.map((story, index) => (
            <ScrollReveal key={story.title} className="news-card" delay={index * 80}>
              <div className={`news-img ${story.cardClass}`}>
                <TablerIcon name={story.icon} size={44} color={story.iconColor} />
              </div>
              <div className="news-body">
                <div className="news-date">{story.date}</div>
                <h4>{story.title}</h4>
                <p>{story.excerpt}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
