package com.example.todo.data

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase
import androidx.sqlite.db.SupportSQLiteDatabase
import java.util.UUID

@Database(entities = [Task::class], version = 1, exportSchema = false)
abstract class TaskDatabase : RoomDatabase() {
    abstract fun taskDao(): TaskDao

    companion object {
        @Volatile
        private var Instance: TaskDatabase? = null

        fun getDatabase(context: Context): TaskDatabase {
            return Instance ?: synchronized(this) {
                Room.databaseBuilder(
                    context.applicationContext,
                    TaskDatabase::class.java,
                    "task_database"
                )
                    .addCallback(object : RoomDatabase.Callback() {
                        override fun onCreate(db: SupportSQLiteDatabase) {
                            super.onCreate(db)
                            db.execSQL(
                                "INSERT INTO tasks (id, title, isDone) VALUES ('${UUID.randomUUID()}', 'Read SwiftUI Documentation 📚', 0)"
                            )
                            db.execSQL(
                                "INSERT INTO tasks (id, title, isDone) VALUES ('${UUID.randomUUID()}', 'Watch WWDC19 Keynote 🎉', 1)"
                            )
                        }
                    })
                    .build()
                    .also { Instance = it }
            }
        }
    }
}
