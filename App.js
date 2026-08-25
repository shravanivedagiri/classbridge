import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  SafeAreaView,
  StatusBar,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Modal,
  Platform,
} from 'react-native';
import { WebView } from 'react-native-webview';

// Try to require the compiled bundle. If it doesn't exist yet, load a descriptive placeholder.
let htmlContent = '';
try {
  htmlContent = require('./www/index.inline.js').default;
} catch (e) {
  htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="display:flex;justify-content:center;align-items:center;height:100vh;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;flex-direction:column;padding:20px;text-align:center;background-color:#f8fafc;color:#0f172a;">
        <div style="max-width:400px;background:white;padding:24px;border-radius:12px;box-shadow:0 4px 6px -1px rgb(0 0 0 / 0.1);">
          <h2 style="margin-top:0;color:#1e3a8a;">ClassBridge Standalone</h2>
          <p style="color:#475569;font-size:14px;line-height:1.5;">Offline bundle file <code>www/index.inline.js</code> is missing or has not been compiled yet.</p>
          <div style="background:#f1f5f9;padding:12px;border-radius:6px;font-family:monospace;font-size:12px;margin:16px 0;text-align:left;word-break:break-all;">
            npm run compile
          </div>
          <p style="color:#64748b;font-size:12px;">Run the compilation script in your workspace terminal, then reload this app.</p>
        </div>
      </body>
    </html>
  `;
}

export default function App() {
  const webViewRef = useRef(null);

  if (Platform.OS === 'web') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <iframe
          srcDoc={htmlContent}
          style={{ border: 'none', width: '100%', height: '100%' }}
          title="ClassBridge Web"
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <WebView
        ref={webViewRef}
        originWhitelist={['*']}
        source={{ html: htmlContent }}
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        allowFileAccess={true}
        allowUniversalAccessFromFileURLs={true}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  webview: {
    flex: 1,
  },
});
