# Municipal Digital Participation Platform - Product Requirements Document

A civic engagement platform connecting municipal governments with citizens through transparent, accessible digital participation in local governance decisions.

**Experience Qualities:**
1. **Trustworthy** - Every interaction reinforces governmental transparency and democratic legitimacy through clear data presentation and secure authentication
2. **Accessible** - Designed for diverse citizens of all technical abilities, ensuring inclusive democratic participation
3. **Civic** - Evokes a sense of responsibility, community engagement, and constructive dialogue through thoughtful design

**Complexity Level**: Light Application (multiple features with basic state)
The platform manages user authentication, proposal browsing, voting, and commenting with persistent state across sessions. While it includes an admin panel, the core functionality revolves around straightforward CRUD operations without complex real-time features or advanced account management.

## Essential Features

### Landing Page
- **Functionality**: Comprehensive public-facing homepage showcasing platform features, statistics, testimonials, and clear calls-to-action for registration/login
- **Purpose**: Attracts new citizens to the platform by demonstrating value, building trust, and explaining the democratic participation process
- **Trigger**: User visits the platform without being authenticated
- **Progression**: Platform URL → Hero section with CTA → Statistics showcase → Feature grid → How it works → Benefits → Testimonials → Final CTA → Footer → Click registration → Auth flow
- **Success criteria**: Clear value proposition visible above fold, smooth scrolling through sections, responsive design on all devices, effective conversion to registration

### User Authentication & Registration
- **Functionality**: Citizens register with comprehensive demographic data (email, password, name, gender, birth date, marital status, children count, education, employment status, household income, neighborhood) and securely log in/out
- **Purpose**: Enables targeted demographic analysis while ensuring one-person-one-vote integrity
- **Trigger**: User clicks "Register" or "Login" from landing page
- **Progression**: Landing page → Registration form → Demographic fields validation (age 18-30 restriction) → Account creation → Auto-login → Dashboard
- **Success criteria**: User can register, receive validation errors for invalid data, log in successfully, and remain authenticated across sessions

### Proposal Feed & Discovery
- **Functionality**: Display all active and completed municipal proposals with title, summary, voting dates, and sorting options (newest, most voted)
- **Purpose**: Provides transparent access to all civic decisions requiring public input
- **Trigger**: User navigates to main dashboard after login
- **Progression**: Login → Dashboard with proposal cards → Sort/filter controls → Proposal list updates → Click card → Detail view
- **Success criteria**: All proposals render correctly, sorting works instantly, users can distinguish active from completed proposals

### Proposal Detail & Voting
- **Functionality**: Full proposal text, objectives, documents/images, real-time vote results (Yes/No percentages and counts), one-time voting per user
- **Purpose**: Informed civic participation through complete information access and measurable opinion collection
- **Trigger**: User clicks any proposal card from feed
- **Progression**: Proposal feed → Click card → Detail page loads → Read content → Click vote button (Yes/No) → Vote registers → Button disables → Results update
- **Success criteria**: Vote is recorded once per user, buttons disable after voting, results reflect new vote immediately, users cannot vote twice

### Comment System & Discussions
- **Functionality**: Citizens post comments on proposals, like/dislike comments once, reply to comments creating threaded discussions
- **Purpose**: Facilitates constructive civic dialogue and diverse perspective sharing
- **Trigger**: User scrolls to comments section on proposal detail page
- **Progression**: Proposal detail → Scroll to comments → Write comment → Submit → Appears chronologically → Other users like/reply → Nested discussion forms
- **Success criteria**: Comments post without moderation, replies nest correctly, like/dislike limited to once per comment per user, discussions remain civil and readable

### Admin Panel - Proposal Management
- **Functionality**: Create, edit, delete proposals with rich content (title, description, images/documents, voting start/end dates)
- **Purpose**: Enables municipal staff to publish civic decisions requiring public input
- **Trigger**: Admin user logs in and navigates to admin dashboard
- **Progression**: Admin login → Dashboard → "Create Proposal" → Fill form (title, description, dates, media) → Publish → Appears in public feed
- **Success criteria**: Proposals appear immediately after creation, dates constrain voting availability, edits reflect instantly, deletions remove from public view

### Admin Panel - Analytics & Reporting
- **Functionality**: View vote distributions (Yes/No percentages), participation rates, comment engagement per proposal, comprehensive demographic breakdowns and trend analysis
- **Purpose**: Provides data-driven insights for evidence-based policy decisions
- **Trigger**: Admin clicks on analytics section or views proposal statistics
- **Progression**: Admin panel → Select proposal → View analytics dashboard → Charts show vote breakdown → Export data option
- **Success criteria**: Charts accurately reflect voting data, demographic breakdowns display when applicable, data updates in real-time

### Admin Panel - AI Analysis
- **Functionality**: Generate AI-powered insights for each proposal including sentiment analysis, participation patterns, demographic insights, key themes from comments, and actionable recommendations
- **Purpose**: Leverages artificial intelligence to extract meaningful patterns from voting data, comments, and demographic information that would be difficult to identify manually
- **Trigger**: Admin navigates to AI Analysis tab and selects a proposal
- **Progression**: Admin panel → AI Analysis tab → Select proposal → Click "Generate Analysis" → AI processes voting data, comments, and demographics → Displays sentiment analysis, participation insights, demographic patterns, key themes, and recommendations
- **Success criteria**: Analysis generates within reasonable time, provides meaningful insights in Turkish, identifies demographic patterns accurately, suggestions are actionable and relevant to the proposal context

## Edge Case Handling

- **Duplicate votes** - System checks user ID against proposal ID in vote records, prevents multiple submissions
- **Age restriction bypass** - Birth date validation on registration rejects users outside 18-30 range with clear error message
- **Empty proposal list** - Display helpful empty state prompting admins to create first proposal
- **Voting on expired proposals** - Voting buttons disabled when current date exceeds end date, showing "Voting Closed" message
- **Missing demographic data** - All registration fields required with inline validation before submission allowed
- **Admin role verification** - Role-based access control prevents regular users from accessing admin panel routes
- **Offensive comments** - (Post-MVP) Moderation system planned; MVP relies on community standards message
- **Concurrent vote submissions** - Last write wins with timestamp verification on server side

## Design Direction

The design should feel **institutional yet approachable, modern yet timeless** - evoking the gravitas of civic duty while remaining welcoming to all citizens regardless of technical literacy. The interface should balance **minimal distractions** with **rich informational density**, ensuring users can quickly understand complex proposals without feeling overwhelmed. Think clean government portals meets contemporary web design - professional, trustworthy, and effortlessly navigable.

## Color Selection

**Complementary palette** - Using blue (trust, stability, governance) and warm accents (community, engagement) to create visual balance between institutional authority and civic warmth.

- **Primary Color**: Deep civic blue `oklch(0.45 0.12 250)` - Communicates governmental authority, trust, and democratic tradition
- **Secondary Colors**: Soft slate `oklch(0.65 0.02 250)` for supporting UI elements, warm terracotta `oklch(0.68 0.13 35)` for engagement metrics
- **Accent Color**: Energetic coral `oklch(0.72 0.15 25)` for calls-to-action and voting buttons, driving civic participation
- **Foreground/Background Pairings**:
  - Background (Pure White `oklch(1 0 0)`): Dark text `oklch(0.25 0.01 250)` - Ratio 12.4:1 ✓
  - Card (Soft Gray `oklch(0.98 0.005 250)`): Dark text `oklch(0.25 0.01 250)` - Ratio 11.8:1 ✓
  - Primary (Civic Blue `oklch(0.45 0.12 250)`): White text `oklch(1 0 0)` - Ratio 7.2:1 ✓
  - Secondary (Soft Slate `oklch(0.65 0.02 250)`): Dark text `oklch(0.25 0.01 250)` - Ratio 4.8:1 ✓
  - Accent (Coral `oklch(0.72 0.15 25)`): Dark text `oklch(0.25 0.01 250)` - Ratio 5.1:1 ✓
  - Muted (Light Gray `oklch(0.94 0.005 250)`): Medium text `oklch(0.50 0.01 250)` - Ratio 6.2:1 ✓

## Font Selection

Typography should convey **clarity, authority, and accessibility** - using a humanist sans-serif that feels both official and friendly, ensuring readability across all devices and literacy levels.

**Primary Font**: Inter - A highly legible geometric humanist sans-serif designed for UI with excellent readability at all sizes, conveying modern governmental professionalism

**Typographic Hierarchy**:
- H1 (Page Titles): Inter Bold / 32px / -0.02em letter-spacing / 1.2 line-height
- H2 (Section Headers): Inter SemiBold / 24px / -0.01em letter-spacing / 1.3 line-height
- H3 (Proposal Titles): Inter SemiBold / 20px / 0em letter-spacing / 1.4 line-height
- Body (Content Text): Inter Regular / 16px / 0em letter-spacing / 1.6 line-height
- Small (Metadata): Inter Regular / 14px / 0em letter-spacing / 1.5 line-height
- Caption (Timestamps): Inter Regular / 12px / 0.01em letter-spacing / 1.4 line-height

## Animations

Animations should feel **measured and deliberate**, reflecting the careful consideration expected in civic processes while maintaining modern web fluidity. Avoid frivolous motion; every animation should reinforce user confidence in system responsiveness.

**Purposeful Meaning**: Motion communicates state changes clearly - votes being registered, comments being posted, proposals loading - with subtle emphasis on democratic actions (voting, commenting) to underscore their importance.

**Hierarchy of Movement**:
- **Primary focus**: Vote button press (satisfying click with subtle scale), proposal card entrance (gentle fade-up)
- **Secondary focus**: Comment submission (smooth expansion), filter changes (clean transitions)
- **Tertiary focus**: Like/dislike micro-interactions (instant feedback), hover states (minimal lift)

## Component Selection

**Components**:
- **Proposal Cards**: Custom component using shadcn Card with Badge for status, Progress for vote visualization
- **Voting Interface**: Custom radio group styled as prominent buttons with shadcn Button variants, disabled state after voting
- **Comment System**: Shadcn Textarea for input, custom nested comment components with Avatar, recursive reply rendering
- **Forms (Registration/Admin)**: Shadcn Form with Input, Select (neighborhoods, demographics), Calendar (birth date), Label, comprehensive validation
- **Admin Dashboard**: Shadcn Tabs for navigation, Table for proposal management, Dialog for create/edit modals
- **Analytics**: Recharts integration with shadcn Card containers, custom visualization components
- **Navigation**: Custom header with shadcn Button, Avatar for user menu, DropdownMenu for logout
- **Feedback**: Sonner toast notifications for votes, comments, errors

**Customizations**:
- **Vote Buttons**: Large, distinct Yes/No buttons with clear visual weight beyond standard button sizes
- **Proposal Status Badge**: Custom color coding (green=active, gray=completed, blue=upcoming)
- **Nested Comments**: Custom recursive component for threaded discussions with indentation and connection lines
- **Demographic Forms**: Multi-step registration wizard not provided by shadcn

**States**:
- **Buttons**: Default (solid), Hover (subtle lift + brightness), Active (pressed scale), Disabled (reduced opacity + cursor not-allowed), Loading (spinner)
- **Inputs**: Default (border), Focus (ring + border color shift), Error (red border + message), Success (green check), Disabled (gray background)
- **Cards**: Default (subtle shadow), Hover (increased shadow + slight lift), Selected/Active (border accent color)

**Icon Selection**:
- **Voting**: ThumbsUp, ThumbsDown (phosphor-icons)
- **Comments**: Chat, ChatCircle, ArrowBendDownRight (reply)
- **Admin**: Plus (create), PencilSimple (edit), Trash (delete), ChartBar (analytics)
- **Navigation**: List (menu), User (profile), SignOut (logout), House (home)
- **Status**: CheckCircle (completed), Clock (active), Calendar (scheduled)
- **Engagement**: Heart (like), HeartBreak (dislike), UsersThree (participation)

**Spacing**:
- Container padding: 6 (24px desktop), 4 (16px mobile)
- Card gaps: 6 (24px)
- Form field spacing: 4 (16px)
- Section spacing: 8 (32px desktop), 6 (24px mobile)
- Component internal padding: Button (3), Card (6), Input (2.5)

**Mobile**:
- **Navigation**: Hamburger menu collapses to Sheet drawer
- **Proposal Cards**: Stack vertically, full-width with reduced padding
- **Vote Buttons**: Remain large and touch-friendly (min 44px height), stack vertically if needed
- **Comment Threads**: Reduce indentation depth, collapse deeply nested threads with "Show more" expansion
- **Admin Panel**: Tabs convert to accordion, tables become scrollable cards
- **Forms**: Single column layout, larger touch targets for Select/Calendar inputs
- **Analytics**: Charts resize responsively, switch to stacked/simplified views on narrow screens
