# Android Todo App

A complete port of the SwiftUI Todo app to Android using Jetpack Compose.

## Features

- ✅ Create new tasks
- ✅ Mark tasks as done/incomplete with visual checkmark
- ✅ Edit task titles
- ✅ Delete tasks with easy edit mode toggle
- ✅ Persistent storage using Room Database
- ✅ Modern UI with Jetpack Compose
- ✅ Seamless data synchronization

## Tech Stack

- **Language**: Kotlin
- **UI Framework**: Jetpack Compose
- **Database**: Room Database
- **Persistence**: Room + coroutines
- **State Management**: ViewModel + StateFlow
- **Minimum API**: 24 (Android 7.0)
- **Target API**: 34

## Project Structure

```
AndroidTodo/
├── app/
│   └── src/main/
│       ├── kotlin/com/example/todo/
│       │   ├── MainActivity.kt
│       │   ├── TodoApplication.kt
│       │   ├── data/
│       │   │   ├── Task.kt
│       │   │   ├── TaskDao.kt
│       │   │   └── TaskDatabase.kt
│       │   ├── viewmodel/
│       │   │   └── TaskViewModel.kt
│       │   └── ui/
│       │       ├── TaskListScreen.kt
│       │       └── theme/
│       │           ├── Color.kt
│       │           ├── Theme.kt
│       │           └── Type.kt
│       └── res/
│           ├── values/
│           │   ├── strings.xml
│           │   ├── colors.xml
│           │   └── themes.xml
│           └── xml/
│               ├── backup_rules.xml
│               └── data_extraction_rules.xml
├── build.gradle (App level)
├── gradle/wrapper/
├── gradlew
├── README.md
└── local.properties
```

## Architecture Overview

### Data Layer
- **Task.kt**: Data model representing a todo item
- **TaskDatabase.kt**: Room database setup with singleton pattern
- **TaskDao.kt**: Data Access Object for CRUD operations

### ViewModel Layer
- **TaskViewModel.kt**: Manages task list state and operations
- Exposes tasks as `StateFlow<List<Task>>`
- Handles add, update, delete, and toggle operations

### UI Layer
- **TaskListScreen.kt**: Main composable showing task list
- **TaskItemRow.kt**: Individual task display with edit mode support
- **Theme/**: Material Design 3 theming

## Getting Started

### Prerequisites
- Android Studio (Giraffe or newer)
- JDK 11 or higher
- Android SDK API level 34

### Setup

1. **Clone or extract the project**
   ```bash
   cd AndroidTodo
   ```

2. **Open in Android Studio**
   - File → Open → Select AndroidTodo folder
   - Android Studio will automatically sync Gradle dependencies

3. **Build the project**
   ```bash
   ./gradlew build
   ```

4. **Run on emulator or device**
   - Select an Android 7.0+ emulator/device
   - Press Run (Shift + F10) or menu → Run

## Usage

### Creating a Task
1. Type task description in the text field at the top
2. Press the "Done" button on the keyboard or Enter key
3. Task will appear in the list instantly

### Marking Tasks Complete
- Click on task or checkmark to toggle completion status
- Completed tasks show a green checkmark ✔

### Editing Tasks
1. Tap the "Edit" button in the top-right
2. Tap the task title to edit its text
3. Tap "Done" when finished

### Deleting Tasks
1. In Edit mode, click the red trash icon next to the task
2. Task will be removed immediately

## Data Persistence

All tasks are automatically saved to the local Room database. The app persists data even after closing and reopening.

## Feature Parity with iOS

| Feature | iOS | Android |
|---------|-----|---------|
| Create Tasks | ✅ | ✅ |
| Mark Done | ✅ | ✅ |
| Edit Tasks | ✅ | ✅ |
| Delete Tasks | ✅ | ✅ |
| Persistence | ✅ | ✅ |
| UI Parity | ✅ | ✅ |

## Requirements

- **Minimum SDK**: API 24 (Android 7.0 Nougat)
- **Target SDK**: API 34 (Android 14)
- **Java**: JDK 1.8+

## License

MIT License - Same as the iOS project

## Troubleshooting

### Build fails with "JAVA_HOME not set"
- Set JAVA_HOME environment variable to your JDK installation path

### Emulator issues
- Use Android Studio's Virtual Device Manager to create/debug emulators
- For API 24+, ensure the emulator image is properly downloaded

### Database issues
- Clear app data: Settings → Apps → AndroidTodo → Storage → Clear Data
- App will recreate database on next launch

---

**Created**: March 2026
**iOS Original**: SwiftUITodo by Suyeol Jeon
**Android Port**: Feature-complete Kotlin/Compose implementation
