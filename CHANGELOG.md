# CHANGELOG

All notable changes to the Solo Leveling System will be documented in this file.

## [1.15.1] - 2025-12-04

### Fixed
- **Social Media Preview Image**: Regenerated OG image to accurately represent the actual app UI
  - Previous AI-generated image looked nothing like the app
  - New image shows: SYSTEM branding, Hunter profile, Status Window, Level, E-Rank, stat bars, currency displays
  - Proper Solo Leveling dark theme with cyan/magenta accents

## [1.15.0] - 2025-12-04

### Added
- **Custom Favicon**: Generated AI favicon with crossed katanas in purple-black shadow aura (Sung Jinwoo inspired)
- **Web App Manifest**: Added manifest.json for Android home screen icon support
- **Custom Social Media Preview**: Generated OG image showing Solo Leveling System UI for link previews

### Changed
- **FirstTimeSetup Text**: Updated "cannot be changed later" to "you can change it later in Customize Profile"
- **PlayerProfileCard Avatar Display**: Now shows custom profile picture if set, otherwise shows class emoji
  - Fixed emoji mapping to match class IDs (fighter, tanker, mage, assassin, ranger, healer, necromancer)
  - Custom uploaded images (base64 data URLs) now properly display in the avatar circle

### Fixed
- **Profile Picture Not Showing**: Fixed bug where custom profile pictures from Customize weren't displaying in Awakening page
- **Browser Tab Icon**: Replaced Lovable favicon with custom Solo Leveling favicon
- **Android Home Screen Icon**: Added web manifest for proper PWA icon display

### Technical
- Updated index.html with new favicon, apple-touch-icon, manifest, and theme-color meta tags
- Created public/manifest.json for PWA support
- Generated public/favicon.png (512x512) and public/og-image.png (1200x630)
- Updated PlayerProfileCard to use AvatarImage component for custom images

## [1.14.0] - 2025-12-04

### Changed
- **Renamed "Stat Points" to "Ability Points"**: Updated terminology throughout the app
  - LevelUpAnimation: Shows "Ability Points Earned" instead of "Stat Points Earned"
  - usePlayerStats: Level up toast says "Ability Points" instead of "Stat Points"
  - Awakening page: Shows "Ability Points Available" instead of "Stat Points Available"

### Fixed
- **Necromancer Mode Modal Overflow**: Modal is now scrollable with max-height of 90vh
  - Previously the modal was too large and cut off on smaller screens
  - Users can now scroll to see all content and access buttons

### Added
- **Separate Analyze/Accept Quest Buttons**: Quest creation now has two distinct actions
  - "Analyze Quest" button appears first for users to analyze their quest description
  - "Accept Quest" button appears only after analysis is complete
  - Removed auto-analyze on blur behavior for better user control
  - Clearer workflow: type description → analyze → accept

## [1.13.0] - 2025-12-04

### Fixed
- **Challenge Reward Exploit**: Fixed bug allowing users to claim challenge rewards multiple times by reloading the page
  - Implemented claim tracking system using localStorage with period-based keys (daily/weekly)
  - Challenges now check if already claimed for current period before allowing claim
  - New challenges only generate if no active/completed challenge exists AND not already claimed for period
  - Prevents duplicate reward farming through page reloads

## [1.12.0] - 2025-12-03

### Added
- **Necromancer Streak Failure Detection**: Automatic penalty system when streak breaks during active challenge
  - Normal Mode: 5% loss of all major stats (XP, Gold, Credits, Gems, STR, AGI, INT, VIT, SEN)
  - Hard Mode: Complete account reset (all stats, XP, currencies, titles, classes wiped)
  - Challenge automatically resets to pending state for reattempt
  - Toast notifications inform user of penalties applied
- **Hard Mode Reattempt**: Added "May reattempt the challenge anytime" text to Hard Mode description

### Changed
- **Necromancer Mode Modal Legibility**: Improved text readability throughout
  - Increased heading sizes from text-xl to text-2xl with tracking-wide
  - Increased body text from text-xs/text-sm to text-base
  - Larger icons (w-10 h-10) and padding (p-3) for mode indicators
  - Increased button height to h-12 with text-base font
  - Better spacing between list items (space-y-2)
  - Clearer visual hierarchy with font-medium and font-bold distinctions
  - Larger warning icons and improved emphasis on critical text

## [1.11.0] - 2025-12-03

### Added
- **Futuristic Sound Effects**: Comprehensive audio feedback system using Web Audio API
  - `playClick()`: Subtle futuristic click for all interactive elements
  - `playSuccess()`: Rewarding "ker-ching" sound for quest completion and purchases
  - `playError()`: Error feedback for failed actions
  - `playHover()`: Subtle hover effect sound
  - `playLevelUp()`: Achievement fanfare for level ups and major unlocks
- **Sound Integration**: Applied sounds throughout the application
  - All buttons emit click sounds on interaction
  - Quest completion triggers success sound
  - Reward Centre purchases play success/error sounds
  - XP Boost Shop purchases play success/error sounds
  - Card Frame Shop unlocks play success/error sounds
  - Level up animations trigger level up sound
  - Necromancer class unlock plays level up sound

### Added
- **Necromancer Unlock Popup**: Global popup notification when 90-day streak is achieved
  - Appears on every page (except /quests) when challenge is complete but unclaimed
  - "Claim Now" button navigates to Quests page
  - "Remind Me Later" dismisses popup temporarily
  - Purple-themed design matching Necromancer aesthetic

### Added
- **Path of the Necromancer Dual-Mode System**: Complete legendary challenge overhaul
  - Challenge is now pending by default - must be manually accepted
  - Side-by-side mode selection modal for comparing options
  
- **Normal Mode (Recommended)**:
  - Safe Attempt with moderate penalties on failure
  - Streak reset + 5% loss of major stats on failure
  - Keep all titles, classes, progress, frames
  - May reattempt anytime
  - Reward: Unlock Necromancer Class only
  
- **Hard Mode (Serious Users Only)**:
  - High-Risk Contract with severe penalties
  - ALL progress resets on failure (stats, XP, currencies, titles, classes)
  - Only card frames are preserved
  - Requires typed confirmation: "I accept this contract."
  - Rewards: Necromancer Class + 10 Levels + 20 all stats + 100 Credits + 5 Gold + 5 Gems

### Technical
- Created `NecromancerModeModal.tsx` component for mode selection
- Extended `LegendaryChallenge` interface with `mode` and `acceptedDate` fields
- Added `NecromancerMode` type ("normal" | "hard" | null)
- Added `NECROMANCER_REWARDS` constant for mode-specific rewards
- New penalty methods in `usePlayerStats`:
  - `applyNecromancerNormalPenalty()`: 5% stat reduction
  - `applyNecromancerHardPenalty()`: Complete reset
  - `applyHardModeRewards()`: Hard mode completion bonuses

## [1.10.2] - 2025-12-02

### Changed
- **Customize Page Auto-Save**: Changes now save automatically with 300ms debounce - no need to click save button
- Removed manual save button, replaced with "Changes are saved automatically" indicator

## [1.10.1] - 2025-12-02

### Fixed
- **Card Frame Shop Layout**: Removed nested scroll area to prevent scroll-within-scroll issue
- **Frame Preview Cards**: Adjusted card heights to fit frames properly without excessive empty space
- **Frame Preview Centering**: Changed previews to be vertically centered instead of top-aligned
- **Individual Frame Positioning**: Updated frameInset system to support per-side values (top, right, bottom, left)
  - Shadow Monarch: Fixed position offset, widened on top/left/right
  - Demon Lord: Added more space on top to show name
  - Storm Caller: Added more space on top
  - Inferno Blaze: Shortened bottom overflow
  - Frozen Fortress: Shortened top and bottom overflow
  - Blood Reaper: Shortened top and bottom overflow
  - Demon Lord: Shortened top and bottom overflow
  - Emerald Guardian: Shortened bottom overflow
  - Celestial Divine: Widened left and right sides
  - Storm Caller: Shortened all 4 sides

### Technical
- Changed `frameInset` from single number to object with `{ top, right, bottom, left }` properties
- Updated `StatsCardFrame.tsx` to apply individual inset values per side
- Removed `ScrollArea` wrapper from `CardFrameShop.tsx`

## [1.10.0] - 2025-11-29

### Changed - Immersive 3D Card Border Redesign
- **Complete overhaul of card edge effects** with thick, textured borders wrapping entire cards
- **Ice Theme (Frozen Fortress)**: 
  - Actual frozen ice texture with crystalline diamond patterns
  - Hanging icicles from all four sides (25 per top/bottom, 20 per left/right)
  - Frost particles floating in the border area
  - Shimmer animation for ice crystal effect
- **Shadow Theme (Shadow Monarch)**:
  - Purple flames/smoke engulfing all borders (inspired by reference images)
  - Multiple layered smoke effects with radial gradients
  - 30+ animated flame tendrils per side with varying heights
  - Shadow particles floating upward
  - Pulsing glow animation
- **Fire Theme (Inferno Blaze, Blood Reaper)**:
  - Raging fire texture with actual flame spikes
  - 20 animated flame spikes per top/bottom edge
  - 15 horizontal flame spikes per side
  - Multiple blur layers for depth
  - Dynamic flicker animation with scale variation
- **Nature Theme (Forest Warden)**:
  - Organic vine borders wrapping all sides
  - SVG vine paths with flowing curves
  - 20+ leaf elements with rotation and pulse animations
  - Green glow effects matching forest theme
- **Cosmic Theme (Cosmic Voyager)**:
  - Nebula effects with multi-color gradients (purple, blue, pink)
  - 40+ twinkling stars per border
  - 3 shooting stars with trail effects
  - Cosmic pulse animation for depth
- **Demon Theme (Demon Lord)**:
  - Dark fire and smoke with red glow
  - 35+ dark flame tendrils with black smoke
  - Ember particles rising from borders
  - Mix-blend-mode screen for authentic demon fire effect
- **Electric Theme (Storm Caller)**:
  - Lightning bolts wrapping all edges
  - 12 animated SVG lightning paths per top/bottom
  - 60 electric particles along borders
  - Rapid spark animation
- **Enhanced Animations**: Updated CSS keyframes for more realistic effects
  - flameFlicker now includes scaleX variation for wavering flames
  - shadowPulse includes scale transform for breathing effect
  - shootingStar has diagonal trajectory
  - demonSmoke includes rotation for swirling effect

### Technical
- Complete rewrite of `src/components/CardEdges.tsx`
- Removed decorative SVG shapes, replaced with thick textured border overlays
- Uses CSS gradients, blur filters, and animations for realistic textures
- Multiple layered div elements for depth and realism
- Optimized animation delays for staggered effects
- Updated `src/index.css` keyframe animations

## [1.9.0] - 2025-11-28

### Added
- **Anime-Style Card Edges**: Custom SVG-based edge decorations matching each frame theme
  - Sharp geometric edges for common/default frames
  - Flame-like edges for fire/inferno themes (Inferno Blaze, Blood Reaper)
  - Ice shard edges for frozen themes (Frozen Fortress)
  - Shadow wispy tendrils for dark themes (Shadow Monarch)
  - Ornate decorative borders for celestial themes (Celestial Divine)
  - Electric lightning bolt edges for storm themes (Storm Caller)
- **Thematic Visual Elements**: Dynamic decorative effects based on card frame
  - Animated flames with pulse effects for fire frames
  - Floating ice crystals with shimmer animation for ice frames
  - Wispy shadow tendrils with float animation for shadow frames
  - Lightning streaks with pulse for electric frames
  - Twinkling stars for celestial frames
  - Energy pulses for emerald/energy frames
- **Share Animation Effects**: Sparkle and glow animations when sharing cards
  - 30 sparkle particles with random colors and positions
  - Radial glow wave effect
  - Smooth animation triggers before card capture
  - Visual feedback for share/download actions
- **4K Download Quality**: Ultra high-resolution card exports
  - 4x scale factor for crystal-clear image quality
  - Maximum PNG quality (1.0) for best results
  - Optimized file naming with "4K" suffix
  - Better for printing and high-resolution displays
- **Custom Profile Picture Support**: Upload your own character images
  - File upload with 2MB size limit and image type validation
  - Support for custom images alongside emoji avatars
  - Preview functionality before applying
  - Remove uploaded image option
  - Images stored as data URLs in localStorage
- **Pokemon-Style Card Redesign**: Complete visual overhaul of stats cards
  - Large character image area (like Pokemon/trading cards) occupying top 60% of card
  - Character images with holographic gradient overlays and glow effects
  - Stat bars with icons, progress bars, and animated fills
  - Cleaner, more professional card layout with better visual hierarchy
  - Character backgrounds with gradient effects matching avatar type
  - Title overlay at bottom of character area
  - Rounded corners (rounded-2xl) for authentic card feel

### Changed
- **Card Frame Definitions**: Extended interface with new style properties
  - Added `edgeStyle` property for custom edge rendering
  - Added `themeElements` for decorative element configuration
  - Each frame now has unique edge styling matching its theme
- **StatsCardFrame Component**: Integrated custom edges and theme elements
  - Renders appropriate SVG edges based on frame style
  - Dynamically generates theme-specific decorative elements
  - Better visual depth and anime-style presentation
- **ShareableStatsCard Component**: Enhanced with animations and quality
  - Animation overlay system with sparkles and glows
  - 4K capture functionality (scale: 4)
  - Disabled state during animation/capture
  - Better error handling and user feedback
  - Updated button labels to reflect 4K quality
- **Design System**: Added 4 new animation keyframes
  - `sparkle`: Scale and fade animation for sparkle particles
  - `wave`: Radial expanding glow wave effect
  - `float`: Smooth floating motion for atmospheric elements
  - `twinkle`: Star-like twinkling effect

### Technical
- Created `src/components/CardEdges.tsx` with SVG edge generation functions
- Added `renderThemeElements()` method in StatsCardFrame for dynamic decorations
- Updated `src/lib/cardFrames.ts` interface with edge and theme properties
- Enhanced `src/index.css` with new animation keyframes
- Improved html2canvas capture with higher scale and quality settings
- Added animation state management in ShareableStatsCard

## [1.8.0] - 2025-11-28

### Added
- **Pokemon-Style Card Frame System**: Collectible card designs for shareable stats
  - 8 unique card frame designs with 5 rarity tiers (Common, Rare, Epic, Legendary, Mythic)
  - Each frame features unique border gradients, glow effects, and corner styles
  - Card frames unlock from Reward Centre using credits (150-1000 credits)
  - Frame rarities: Common (free), Rare (150-200), Epic (300), Legendary (500), Mythic (1000)
- **Advanced Card Animations**: Multiple dynamic visual effects
  - Pulse, Shimmer, Glow, Particles, and Holographic animations
  - Canvas-based particle system with 30 floating particles for particle animation
  - Animated stat numbers with smooth scaling effects
  - Custom CSS keyframes for shimmer, glow, and holographic effects
- **Card Frame Shop**: New Reward Centre tab for frame purchasing
  - Browse all available card frames with preview functionality
  - Live preview dialog showing card with current player stats
  - Rarity badges with color-coded indicators
  - Purchase frames using credits earned from gameplay
  - Lock indicators for unavailable frames
- **Card Frame Customization**: Enhanced profile customization
  - Select from unlocked card frames in Customize page
  - Preview each frame with live player stats before applying
  - Frame selection persists across app
  - Visual indicators for locked/unlocked frames
- **Redesigned Stats Card**: Pokemon card-inspired layout
  - 2:3 aspect ratio card design (420px max width)
  - Dynamic styling based on selected frame
  - Corner decorations matching frame style (sharp/rounded/ornate/geometric)
  - Background overlays with frame-specific patterns and gradients
  - Compact stat display optimized for card format (3-letter abbreviations)
  - Glowing effects and shadows matching frame colors
  - Enhanced visual hierarchy with better spacing

### Changed
- **ShareableStatsCard Component**: Refactored to use new StatsCardFrame component
- **Rewards Page**: Added "Card Frames" tab between Rewards and XP Boosts (3 tabs total)
- **Customize Page**: Added card frame selection section with preview dialogs
- **Storage System**: Extended PlayerStats interface with `selectedCardFrame` and `unlockedCardFrames` properties
- **Design System**: Added custom animation keyframes (shimmer, glow, holographic, stat-number)

### Technical
- Created `src/lib/cardFrames.ts` with CARD_FRAMES definitions and getRarityColor utility
- Created `src/components/StatsCardFrame.tsx` for Pokemon-style card rendering with animations
- Created `src/components/CardFrameShop.tsx` for frame purchasing and preview interface
- Updated `src/index.css` with 4 new animation keyframes
- Storage migration automatically adds default frame to existing users
- Frame preview uses Dialog component for modal display

## [1.7.0] - 2025-11-27

### Fixed
- **Gate Failure Penalties**: Fixed bug where gate abandonment penalties weren't being applied to player stats
  - Penalties now properly deduct: -10% Credits, -10% XP, -5 all stats, -1 level
  - Applied with timeout to ensure proper state synchronization
- **Reward Centre Navigation**: Fixed button in Awakening page to properly navigate to Reward Centre tab
  - Now uses React Router navigation with automatic tab switching
  - User lands directly on Rewards tab instead of Daily Quests

### Changed
- **Credits Conversion Rate**: Updated from 2 XP = 1 credit to 10 XP = 1 credit
  - Makes credit economy more balanced and rewards more valuable
  - Quest completion now awards credits at 1/10th of XP value

### Added
- **Daily/Weekly Challenges System**: New separate challenge system with high-value rewards
  - Daily challenges: Complete X quests, achieve habits, perfect completion (200-300 XP rewards)
  - Weekly challenges: Complete 50 quests, maintain 7-day streak, clear gates, earn XP (1500-2500 XP rewards)
  - Auto-generates new challenges when previous ones expire or complete
  - Tracks progress automatically based on player activity
  - Rewards include XP, Gold, Gems, and Credits
  - New "Challenges" tab in Quests page
- **XP Boost Shop**: Purchase temporary XP multipliers with Gold and Gems
  - Minor Boost (1.5x): 200 Gold for 30 mins, 350 Gold + 5 Gems for 60 mins
  - Major Boost (2x): 400 Gold for 30 mins, 700 Gold + 10 Gems for 60 mins
  - Legendary Boost (3x): 25 Gems for 30 minutes
  - Active boost display with countdown timer
  - Only one boost can be active at a time
  - New "XP Boosts" tab in Quests page
- **Resource Earning Guide**: Added clear information on how to earn Gold and Gems
  - Gold: Earned from completing Gates (boss challenges)
  - Gems: Earned from completing Weekly Challenges
  - Info card displayed in XP Boost Shop

### Technical
- Added `challenges.ts` library for challenge generation and management
- Created `ChallengesPanel.tsx` component for challenge UI
- Created `XPBoostShop.tsx` component for boost purchasing system
- Extended Quests page with 4 tabs: Daily Quests, Challenges, XP Boosts, Rewards
- Challenge progress automatically tracked via storage monitoring
- Boost expiration tracked with localStorage persistence

## [1.6.0] - 2025-11-27

### Changed
- **Rank System**: E-Rank now persists until Level 5, D-Rank starts at Level 6 (previously Level 10)
- **Gate Restrictions**: Only one gate can be active at a time to prevent parallel challenges
- **Statistics Layout**: Moved Gold, Gems, and Credits from Status Window to Statistics section
- **Shadow Dungeon Gate**: Now unlocks at Level 6 instead of Level 5

### Added
- **Automatic Gate Progress Tracking**: Gate daily challenges now auto-complete when requirements are met
  - E-Rank (Goblin Cave): Auto-marks when all daily quests are complete
  - D-Rank (Shadow Dungeon): Auto-marks when all quests + 1 habit complete
  - C-Rank (Temple of Chaos): Auto-marks when all quests complete + 7-day streak maintained
  - B-Rank (Frozen Citadel): Auto-marks when all quests + all active habits complete
  - A-Rank & S-Rank: Auto-marks on 100% completion
  - System automatically checks progress when stats update
  - Auto-completes gate when all 7 days are done
- **Gate Failure Penalties**: Failing or abandoning a gate now applies severe penalties:
  - -10% Credits (rounded)
  - -10% Total XP (rounded)
  - -5 to each stat (Strength, Agility, Intelligence, Vitality, Sense)
  - -1 Level demotion (additional to level loss from XP reduction)
  - Total power reduction of 25
  - Stats cannot go below 10 minimum
  - New `applyGatePenalty()` method in usePlayerStats hook
- **Reward Cost Minimum**: Custom rewards must cost at least 20 credits
  - Validation on reward creation
  - Input field enforces minimum value
  - Helper text shows minimum requirement
- **Habit Statistics Panel**: Comprehensive analytics view with visual charts
  - Active habits count
  - Win rate percentage across completed habits
  - Best streak across all habits (calculated from completion history)
  - Total days tracked across all habits
  - Win/Loss/In Progress progress bars with percentages
  - Completion rate by individual habit with colored progress bars
  - Average completion rate for active habits
  - New fourth tab "Stats" in Habits page
- **Reward Centre Access**: Direct button in Statistics section to open Reward Centre

### Fixed
- Gate auto-completion now properly triggers when all 7 days are marked complete
- Gate challenge descriptions now clarify auto-completion behavior
- System warning updated to mention one-gate-at-a-time restriction and penalties

### Technical
- Added HabitStatistics.tsx component for analytics visualization
- Extended usePlayerStats hook with applyGatePenalty method
- Gates.tsx now monitors quest and habit completion via storage for auto-marking
- Enhanced gate status checking with more robust logic
- Default reward creditCost changed from 50 to 50 with 20 minimum

## [1.5.0] - 2025-11-27

### Added
- **Gates System**: Complete boss challenge system
  - 6 gates from E-Rank to S-Rank with escalating difficulty
  - 7-day commitment challenges with daily completion tracking
  - Rank-based visual styling with glowing effects
  - Loss counter that tracks failures
  - Progressive unlock system based on player level (E-Rank at Lv1, S-Rank at Lv100)
  - Dramatic lore text and system warnings for each gate
  - Special rewards: massive XP, Gold, and exclusive titles
  - Boss names: Goblin Chieftain, Shadow Beast, Chaos Knight, Ice Monarch, Red Dragon, Shadow Monarch
  - Status tracking: locked, active, completed, failed
  - Rechallenge system after failure
  - Daily challenge requirements that scale with difficulty
  
### Changed
- **Typography Enhancement**: All major headings now use Cinzel font
  - Status Window, Statistics, Daily Quests, Reward Centre, Gates, Habits, XP History
  - Creates consistent imperial/authoritative aesthetic throughout app
  - Matches Solo Leveling manhwa theme
  
### Technical
- Added Gate interface to storage.ts with comprehensive data structure
- Implemented gate state management with localStorage persistence
- Auto-unlock system checks player level on mount and level changes
- Default gates preloaded on first visit

## [1.4.0] - 2025-11-27

### Added
- **Credits System**: New currency for Reward Centre
  - Quests now award Credits (50% of XP value)
  - Credits displayed in Awakening page alongside Gold and Gems
  - Credits migration for existing saves
- **Reward Centre**: Complete reward management system
  - Create custom rewards with Credit costs
  - Default rewards included (1 Hour Free Time, Game for 30 mins, etc.)
  - Claim rewards by spending Credits
  - Reset claimed rewards
  - Delete unwanted rewards
  - Integrated as second tab in Quests page
- **Timezone Selector Overhaul**: Continuous scrolling UTC offset list
  - All timezones from UTC-11:00 to UTC+14:00
  - Includes half-hour offsets (UTC+05:30, UTC+09:30, etc.)
  - Organized chronologically by offset for easy navigation
  - Scrollable list with offset labels

### Changed
- **Status → Awakening**: Renamed page to match Solo Leveling theme
  - Updated navigation label
  - Updated route in App.tsx
  - Updated tab label
- **Total XP Display**: Moved from Status Window to Statistics card
  - Now prominently displayed below radar chart
  - Better visibility and more logical placement

### Technical
- Added credits field to PlayerStats interface
- Credits stored in localStorage with migration support
- Rewards stored separately in localStorage

## [1.3.0] - 2025-11-26

### Added
- **Automatic Daily Quest Reset**: Quests now reset at midnight based on user's timezone
  - Prevents manual reset exploitation for stats/points farming
  - Next reset countdown displayed to users
  - Uses IANA timezone database (e.g., "America/New_York")
- **Timezone Selection**: Users can choose their preferred timezone
  - Located in Customize page
  - Affects daily quest reset timing
  - Defaults to system timezone

### Changed
- Removed manual "Reset Quests" button to prevent exploitation
- Quest reset is now fully automatic and timezone-aware

### Technical
- Added UserSettings interface in storage.ts for timezone preference
- Implemented timezone-aware date comparison in dateUtils.ts
- Quest reset logic moved to useEffect with interval checking
