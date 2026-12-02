import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { useDisclosureRow } from '../hooks/useDisclosureRow';
import { durationLabel } from '../utils/duration';
import type { Activity } from '../types';
import { useLang } from '../i18n';

export function ActivityItem({ item }: { item: Activity }) {
  const { t } = useLang();
  const { prefix, link, suffix, date, detail, slug, logo } = item;
  const { rowProps, detailId, pinned, shut } = useDisclosureRow(!!detail && detail.length > 0);
  return (
    <div className={`activity-item${pinned ? ' is-open' : ''}${shut ? ' is-shut' : ''}`} {...rowProps}>
      <p>
        {slug ? <Link to={`/extra-curricular/${slug}`}>{prefix}</Link> : prefix}
        {link &&
          (link.url.startsWith('/') ? (
            <Link to={link.url}>{link.label}</Link>
          ) : (
            <a href={link.url} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          ))}
        {suffix}
      </p>
      <div className="date">
        <p>
          {date}
          {durationLabel(date) && <span className="date-rel"> · {durationLabel(date)}</span>}
        </p>
      </div>
      {detail && detail.length > 0 && (
        <div className="detail-wrap" id={detailId}>
          <div className="detail-box">
            {logo && (
              <div className="activity-logos">
                {[logo].flat().map((src) => (
                  <img key={src} className="activity-logo" src={src} alt="" loading="lazy" />
                ))}
              </div>
            )}
            {detail.map((para, i) => (
              <Fragment key={i}>
                <p>{t(para)}</p>
                {i < detail.length - 1 && <br />}
              </Fragment>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
