import { siteContent } from '../data/siteContent';
import SectionHeader from './SectionHeader';
import ScrollReveal from './ScrollReveal';

export default function Team() {
  const { team } = siteContent;

  return (
    <section className="section team" id="team">
      <div className="site-inner">
        <SectionHeader tag={team.tag} title={team.title} subtitle={team.subtitle} />
        <div className="team-grid">
          {team.members.map((member, index) => (
            <ScrollReveal key={member.name} className="team-card" delay={index * 70}>
              <div className={`team-avatar ${member.avatarClass}`}>{member.initials}</div>
              <h4>{member.name}</h4>
              <div className="role">{member.role}</div>
              <div className="role-am">{member.roleAm}</div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
