import { AppScreenshot } from '@/components/features/AppScreenshot';
import { FeatureDetailPage, featureMetadata } from '@/components/features/FeatureDetailPage';
import { FeatureSection } from '@/components/features';

export const metadata = featureMetadata('study-groups', 'Study Groups & Leaderboards — Learn Together', 'Join friends by invite code, share weekly study progress, and coordinate practice invitations with PassVerse Study Groups.');

export default function StudyGroupsPage() {
  return (
    <FeatureDetailPage featureKey="study-groups" variant="light" title="Study together. Stay motivated." intro="Build a small study circle with friends, share your weekly learning activity, and keep practising towards a common goal."
      visual={<AppScreenshot eager screen="groups-light" alt="Study Groups screen with three example groups and join and create actions" caption="App screenshot · demonstration group names and membership" />}
      workflowTitle="Create or join a study circle" problem="Exam preparation can feel lonely. Invite friends to study alongside you, see how your group is progressing and choose shared practice topics."
      steps={[
        { title: 'Open Groups', description: 'Join a group with an invite code, or create one with Premium and choose its exam focus.' },
        { title: 'Invite classmates', description: 'Share the invite code with friends you want to study with. Each group can have up to 20 members.' },
        { title: 'Study together', description: 'Check the weekly group board, activity and practice invitations whenever you are online.' },
      ]}
      additionalLimitations={['Group admins currently need to stay in the groups they create. Members can leave.']}
      faq={[
        { q: 'Do I need Premium to join a group?', a: 'Joining and viewing groups is free. Creating a group is a Premium feature.' },
        { q: 'How many groups can I join?', a: 'Each student can belong to up to three groups, with a maximum of 20 members in each group.' },
        { q: 'How do group challenges work?', a: 'An administrator creates a time-limited practice invitation for a subject and an optional year. Members open the invitation and practise at their own pace.' },
        { q: 'Who can see my leaderboard information?', a: 'Your display name and points are visible to signed-in students on the weekly individual board, and group boards are visible to members. The app currently has no leaderboard visibility toggle.' },
        { q: 'Can I use study groups offline?', a: 'Groups, activity and leaderboards need an internet connection.' },
      ]}>
      <FeatureSection title="Pick a shared practice focus" layout="stacked" tone="lavender">
        <p className="text-lg leading-relaxed text-[var(--color-gray-600)]">Group administrators can set a practice invitation for everyone to try over one, three or seven days. Members launch a regular practice session from the invitation and work towards their own study goals.</p>
      </FeatureSection>
      <FeatureSection id="leaderboards" title="Celebrate consistent effort" layout="stacked" tone="white">
        <div className="space-y-4 text-lg leading-relaxed text-[var(--color-gray-600)]"><p>The weekly individual leaderboard ranks saved XP, the school board compares monthly or all-time school totals, and each study group has its own weekly board.</p><p>All three boards are free to view online. Finish practice and mocks online to record your activity and earned XP.</p></div>
      </FeatureSection>
    </FeatureDetailPage>
  );
}
