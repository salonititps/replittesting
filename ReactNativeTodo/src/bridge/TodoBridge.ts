/**
 * TodoBridge — Native Module Bridge Scaffold
 *
 * This module provides a unified interface that attempts to call the native
 * Android/iOS TodoNativeBridge module first. If the native module is not
 * available (e.g., on web or when the native bridge has not been linked),
 * it falls back transparently to the JS AsyncStorage implementation.
 *
 * Native module interface (for iOS: RCTTodoBridge / Android: TodoNativeBridgeModule):
 *   - initialize() → Promise<void>
 *   - getTodos() → Promise<string>   (JSON-encoded Todo[])
 *   - syncTodos(json: string) → Promise<void>
 *   - clearTodos() → Promise<void>
 */

import { NativeModules, Platform } from 'react-native';
import { Todo } from '../types';

const BRIDGE_TAG = '[TodoBridge]';

interface NativeTodoBridgeInterface {
  initialize(): Promise<void>;
  getTodos(): Promise<string>;
  syncTodos(json: string): Promise<void>;
  clearTodos(): Promise<void>;
}

const NativeBridge: NativeTodoBridgeInterface | undefined =
  NativeModules.TodoNativeBridge;

const isBridgeAvailable = !!NativeBridge;

export const TodoBridge = {
  isNative: isBridgeAvailable,
  platform: Platform.OS,

  /**
   * Initialize the native bridge (e.g., open the native DB).
   * No-op if bridge is unavailable.
   */
  initialize: async (): Promise<void> => {
    if (NativeBridge?.initialize) {
      try {
        await NativeBridge.initialize();
        console.log(`${BRIDGE_TAG} Native bridge initialized on ${Platform.OS}`);
      } catch (e) {
        console.warn(`${BRIDGE_TAG} Native initialize failed:`, e);
      }
    } else {
      console.log(`${BRIDGE_TAG} Native bridge unavailable — using JS fallback`);
    }
  },

  /**
   * Fetch todos from the native layer. Returns null if bridge unavailable,
   * in which case the Redux slice falls back to AsyncStorage.
   */
  getTodos: async (): Promise<Todo[] | null> => {
    if (NativeBridge?.getTodos) {
      try {
        const json = await NativeBridge.getTodos();
        return JSON.parse(json) as Todo[];
      } catch (e) {
        console.warn(`${BRIDGE_TAG} getTodos failed:`, e);
      }
    }
    return null;
  },

  /**
   * Push the current todo list to the native layer for sync/persistence.
   * No-op if bridge is unavailable.
   */
  syncTodos: async (todos: Todo[]): Promise<void> => {
    if (NativeBridge?.syncTodos) {
      try {
        await NativeBridge.syncTodos(JSON.stringify(todos));
      } catch (e) {
        console.warn(`${BRIDGE_TAG} syncTodos failed:`, e);
      }
    }
  },

  /**
   * Clear all todos from the native layer.
   * No-op if bridge is unavailable.
   */
  clearTodos: async (): Promise<void> => {
    if (NativeBridge?.clearTodos) {
      try {
        await NativeBridge.clearTodos();
      } catch (e) {
        console.warn(`${BRIDGE_TAG} clearTodos failed:`, e);
      }
    }
  },
};

/*
 * ─── HOW TO IMPLEMENT THE NATIVE MODULE ────────────────────────────────────
 *
 * ANDROID (Kotlin — app/src/main/kotlin/com/example/todo/bridge/):
 *
 *   class TodoNativeBridgeModule(reactContext: ReactApplicationContext)
 *     : ReactContextBaseJavaModule(reactContext) {
 *
 *     override fun getName() = "TodoNativeBridge"
 *
 *     @ReactMethod fun initialize(promise: Promise) { promise.resolve(null) }
 *     @ReactMethod fun getTodos(promise: Promise) { promise.resolve("[]") }
 *     @ReactMethod fun syncTodos(json: String, promise: Promise) { promise.resolve(null) }
 *     @ReactMethod fun clearTodos(promise: Promise) { promise.resolve(null) }
 *   }
 *
 * iOS (Swift — TodoNativeBridge.swift):
 *
 *   @objc(TodoNativeBridge)
 *   class TodoNativeBridge: NSObject {
 *     @objc func initialize(_ resolve: RCTPromiseResolveBlock, rejecter reject: RCTPromiseRejectBlock) { resolve(nil) }
 *     @objc func getTodos(_ resolve: RCTPromiseResolveBlock, rejecter reject: RCTPromiseRejectBlock) { resolve("[]") }
 *     @objc func syncTodos(_ json: String, resolver resolve: RCTPromiseResolveBlock, rejecter reject: RCTPromiseRejectBlock) { resolve(nil) }
 *     @objc func clearTodos(_ resolve: RCTPromiseResolveBlock, rejecter reject: RCTPromiseRejectBlock) { resolve(nil) }
 *   }
 * ───────────────────────────────────────────────────────────────────────────
 */
