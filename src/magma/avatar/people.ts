import { AVATAR_PEOPLE, type MagmaAvatarPerson } from '../ui'
import photos from './avatars.jpg'

/** The portfolio's demo people: the library's names and tints, plus the photo sheet (the library ships no photos). */
const CELLS: [number, number][] = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]
export const DEMO_AVATAR_PEOPLE: MagmaAvatarPerson[] = AVATAR_PEOPLE.map((p, i) => ({ ...p, src: photos, cell: CELLS[i] }))
