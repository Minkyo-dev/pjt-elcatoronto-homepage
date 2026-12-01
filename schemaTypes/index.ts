import {type SchemaTypeDefinition} from 'sanity';
import {event} from './event';
import {expertise} from './expertise';
import {historyEntry} from './historyEntry';
import {mentee} from './mentee';
import {mentor} from './mentor';
import {nextCohort} from './nextCohort';
import {localeBlockContent, localeString, localeText, localizedImage} from './objects/localized';
import {post} from './post';
import {report} from './report';
import {sponsor} from './sponsor';
import {stat} from './stat';
import {teamMember} from './teamMember';

export const schemaTypes: SchemaTypeDefinition[] = [
  localeString,
  localeText,
  localeBlockContent,
  localizedImage,
  mentor,
  mentee,
  expertise,
  nextCohort,
  post,
  event,
  stat,
  sponsor,
  historyEntry,
  teamMember,
  report,
];

/** Types edited as one fixed document (document ID = type name). */
export const SINGLETON_TYPES = new Set(['nextCohort']);
