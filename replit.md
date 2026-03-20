# Todo App — React Native + iOS + Android

## Overview

This project contains three todo app implementations:

| Directory | Platform | Stack |
|-----------|----------|-------|
| `ReactNativeTodo/` | **Web / iOS / Android** | React Native (Expo), Redux Toolkit, AsyncStorage |
| `AndroidTodo/` | Android native | Kotlin, Jetpack Compose, Room DB |
| `SwiftUITodo/` | iOS native | Swift, SwiftUI |

## React Native App (Primary — runs in browser)

### Architecture

```
ReactNativeTodo/
├── App.tsx                     # Root: Provider + screen navigation state
├── src/
│   ├── types/index.ts          # Todo interface, TaskStatus, FilterType
│   ├── store/
│   │   ├── index.ts            # Redux store config
│   │   └── todosSlice.ts       # Slice: state, async thunks, selectors
│   ├── bridge/TodoBridge.ts    # Native module bridge scaffold (iOS/Android)
│   ├── theme/index.ts          # Colors, typography, spacing constants
│   ├── components/
│   │   └── TodoItem.tsx        # Task row (normal + edit mode)
│   └── screens/
│       ├── TaskListScreen.tsx  # Main screen: list, create, filter
│       └── TaskEditScreen.tsx  # Edit task title screen
├── proxy.js                    # Proxy: port 5000 → Expo webpack (19006)
├── start-web.sh                # Startup: proxy + expo start --web
├── webpack.config.js           # Custom webpack config (allow all hosts)
├── app.json                    # Expo config
└── package.json
```

### Data Model

```ts
interface Todo {
  id: string;          // UUID-like string
  title: string;
  status: 'pending' | 'in-progress' | 'done';  // extends original isDone boolean
  createdAt: number;
}
```

### Features

- **CRUD**: Create (type + Enter), Read (filtered list), Update (edit screen), Delete (edit mode)
- **Status cycling**: Tap a task to cycle pending → in-progress → done → pending
- **Filtering**: All / Pending / In Progress / Done filter chips
- **Persistence**: AsyncStorage with Redux Toolkit async thunks
- **Native bridge**: Stub scaffold for iOS/Android NativeModules (falls back to JS)
- **Cross-platform**: SafeAreaView, Platform.select, responsive landscape layout

### Run Instructions

```bash
# Web (in Replit — already configured)
cd ReactNativeTodo && bash start-web.sh

# iOS (requires macOS + Xcode)
cd ReactNativeTodo && npx expo run:ios

# Android (requires Android Studio + SDK)
cd ReactNativeTodo && npx expo run:android

# Install dependencies
cd ReactNativeTodo && npm install --legacy-peer-deps
```

## Native Apps

### Android
Open `AndroidTodo/` in Android Studio → sync Gradle → run on API 24+ emulator/device.

### iOS
Open `SwiftUITodo/SwiftUITodo.xcodeproj` in Xcode 11+ → run on simulator/device.

## Workflow

- **Start application**: `cd ReactNativeTodo && bash start-web.sh`
- Proxy on port 5000 → Expo webpack dev server on port 19006
- Metro bundler on port 8081 (for Expo Go / native)
