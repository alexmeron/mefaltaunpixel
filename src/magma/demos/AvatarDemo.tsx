import { MagmaAvatarGroup, scope } from '../ui'
import { DEMO_AVATAR_PEOPLE } from '../avatar/people'

/** Gallery card 22: the avatar group alone, Mixed, four faces and the +2. */
export function AvatarDemo() {
  return (
    <div className={scope.scope} style={{ width: '100%', display: 'grid', justifyItems: 'center' }}>
      <MagmaAvatarGroup people={DEMO_AVATAR_PEOPLE} />
    </div>
  )
}
