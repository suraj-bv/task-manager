# Convex Tasks - Task Manager App

A modern, production-ready task manager application built with React Native, Expo, Convex, and TypeScript.

## Features

- ✅ Create, update, and delete tasks with real-time sync
- ✅ Mark tasks as complete with optimistic UI updates
- ✅ Real-time synchronization across all devices
- ✅ Toast notifications for user feedback
- ✅ Dark mode & Light mode support
- ✅ Haptic feedback on tab interactions
- ✅ Cross-platform (iOS, Android)
- ✅ Type-safe with TypeScript
- ✅ Production-ready with EAS Build

## Tech Stack

- **Frontend**: React Native with Expo Router
- **Backend**: Convex (real-time database)
- **Language**: TypeScript
- **Icons**: Material Icons (@expo/vector-icons)
- **Build**: EAS Build with Expo
- **Theme**: System-aware dark/light mode

## Prerequisites

- Node.js (v18+)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Convex CLI (`npm install -g convex`)
- (For production) EAS account

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Convex (Development)

```bash
# Start Convex dev server (in a separate terminal)
npx convex dev
```

This will:

- Create/connect to your Convex project
- Set up your development deployment
- Create `.env.local` with your development URL
- Deploy schema and functions

### 3. Run the App

```bash
# Start Expo development server
npm start

# Then press:
# - 'a' for Android
# - 'i' for iOS
# - 'w' for Web
```

## Project Structure

```
convex-tasks/
├── app/                          # Expo Router app directory
│   ├── _layout.tsx              # Root layout with Convex & Theme providers
│   └── (tabs)/                  # Tab navigation
│       ├── _layout.tsx          # Tab layout configuration
│       ├── index.tsx            # Tasks screen
│       └── explore.tsx          # About screen
│
├── components/                   # Reusable components
│   ├── task-item.tsx            # Individual task list item
│   ├── task-input.tsx           # Task input form
│   ├── toast.tsx                # Toast notification component
│   ├── themed-text.tsx          # Theme-aware text component
│   ├── themed-view.tsx          # Theme-aware view component
│   ├── haptic-tab.tsx           # Tab button with haptic feedback
│   ├── parallax-scroll-view.tsx # Parallax scroll effect
│   └── ui/
│       ├── icon-symbol.tsx      # Icon component wrapper
│       └── collapsible.tsx      # Collapsible section component
│
├── convex/                       # Convex backend
│   ├── schema.ts                # Database schema definition
│   ├── tasks.ts                 # Task queries & mutations
│   └── _generated/              # Auto-generated API types
│       ├── api.d.ts
│       ├── api.js
│       ├── server.d.ts
│       ├── server.js
│       └── dataModel.d.ts
│
├── constants/                    # App constants
│   └── theme.ts                 # Theme colors and fonts
│
├── hooks/                        # Custom React hooks
│   ├── use-color-scheme.ts      # Color scheme detection
│   └── use-theme-color.ts       # Theme color selection
│
├── assets/                       # Images and icons
│   └── images/                  # App images
│
├── app.json                      # Expo configuration
├── eas.json                      # EAS Build configuration
├── tsconfig.json                # TypeScript configuration
├── package.json                 # Dependencies
└── README.md                     # This file
```

## Convex Backend

### Database Schema

The app uses a `tasks` table with the following structure:

```typescript
{
  title: string; // Task title
  completed: boolean; // Completion status
  createdAt: number; // Timestamp
  userId: string; // Optional user ID
}
```

Indexes:

- `by_user`: For filtering tasks by user
- `by_created`: For sorting by creation time

### API Functions

**Queries:**

- `list()` - Get all tasks sorted by creation time (newest first)

**Mutations:**

- `create(title)` - Create a new task
- `update(id, updates)` - Update task title or completion status
- `remove(id)` - Delete a task

## Development vs Production

### Development Setup

```bash
# Terminal 1: Start Convex backend
npx convex dev

# Terminal 2: Start Expo
npm start
```

- Uses development Convex deployment
- Hot reload enabled
- Easy debugging with React DevTools

### Production Setup

1. **Deploy Convex backend to production:**

   ```bash
   npx convex deploy
   ```

   - Promotes dev deployment to production
   - Migrates data if needed
   - Updates production URL

2. **Set EAS environment variables:**

   ```bash
   eas secret create
   ```

   Name: `EXPO_PUBLIC_CONVEX_URL`
   Value: `https://frugal-fish-92.convex.cloud` (your production URL)

3. **Build production APK:**
   ```bash
   eas build --platform android
   ```

   - Creates production-optimized APK
   - Uses production Convex URL from EAS secrets
   - Ready for Google Play Store

## Key Implementation Details

### Toast Notifications

Uses `react-native` `Animated` API for smooth slide-in/out animations:

- Success (green): For task creation/deletion
- Error (red): For failed operations
- Auto-dismiss after 3 seconds

### Optimistic Updates

Task completion state updates UI immediately, then syncs with server:

- Provides instant user feedback
- Rolls back on error
- See `app/(tabs)/index.tsx`

### Type Safety

- Full TypeScript support
- Auto-generated Convex types
- Type-safe mutations and queries

### Dark Mode

- System-aware (respects device settings)
- Automatic switching
- Custom color palette per theme

## Building for Production

### Android Build

```bash
# Preview build (for testing before submission)
eas build --platform android --profile preview

# Production build (for Google Play Store)
eas build --platform android --auto-submit
```

### Configuration

- `app.json` - Expo app configuration
- `eas.json` - Build profiles and settings
- `tsconfig.json` - TypeScript settings
- `.env.local` - Convex deployment (git-ignored)

## Troubleshooting

### Convex Connection Issues

```bash
# Check Convex dev server
npx convex dev

# Verify deployment
npx convex env

# Check app is using correct URL
# Look at: app/_layout.tsx - CONVEX_URL variable
```

### Build Errors

```bash
# Clear cache
npm install

# Rebuild types
npx convex dev

# Clear Expo cache
npx expo start -c
```

### Toast Not Showing

- Ensure component is wrapped in ConvexProvider
- Check z-index is set correctly
- Verify StatusBar doesn't overlap

### Dark Mode Issues

- Check `use-color-scheme.ts` hook
- Verify colors are defined in `constants/theme.ts`
- Test on device with dark mode enabled

## Performance Optimization

- ✅ Memoized components (React.memo)
- ✅ Optimistic UI updates
- ✅ Efficient list rendering (FlatList)
- ✅ Lazy loading with Expo Router
- ✅ Minified production builds

## Security Notes

- ✅ Production Convex URL stored in EAS secrets
- ✅ Never commit `.env.local` (git-ignored)
- ✅ Use environment variables for sensitive data
- ✅ Convex automatically handles data validation

## Resources

- [Convex Documentation](https://docs.convex.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [React Native Docs](https://reactnative.dev/)
- [EAS Build Docs](https://docs.expo.dev/build/introduction/)
- [Material Icons](https://fonts.google.com/icons)

## Support

For issues with:

- **Convex**: [Convex Discord](https://www.convex.dev/discord)
- **Expo**: [Expo Discord](https://chat.expo.dev/)
- **React Native**: [RN Community](https://reactnative.dev/help)

---

**Version**: 1.0.0  
**Last Updated**: January 2026  
**Status**: Production Ready ✅
