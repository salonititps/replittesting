package com.example.todo

import android.os.Bundle
import android.net.Uri
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.Surface
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument
import com.example.todo.ui.TaskEditScreen
import com.example.todo.ui.TaskListScreen
import com.example.todo.ui.theme.AndroidTodoTheme
import com.example.todo.viewmodel.TaskViewModel

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            AndroidTodoTheme {
                Surface(
                    modifier = Modifier.fillMaxSize(),
                    color = Color.White
                ) {
                    val taskViewModel: TaskViewModel = viewModel()
                    val navController = rememberNavController()

                    NavHost(navController = navController, startDestination = "list") {
                        composable("list") {
                            TaskListScreen(
                                viewModel = taskViewModel,
                                onEditTask = { taskId ->
                                    navController.navigate("edit/${Uri.encode(taskId)}")
                                }
                            )
                        }

                        composable(
                            route = "edit/{taskId}",
                            arguments = listOf(navArgument("taskId") { type = NavType.StringType })
                        ) { backStackEntry ->
                            val taskId = Uri.decode(backStackEntry.arguments?.getString("taskId") ?: "")
                            TaskEditScreen(
                                taskId = taskId,
                                viewModel = taskViewModel,
                                onBack = { navController.popBackStack() }
                            )
                        }
                    }
                }
            }
        }
    }
}
