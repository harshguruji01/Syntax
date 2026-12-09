package com.harshguruji.syntax;

import android.app.Activity;
import android.app.AlertDialog;
import android.app.role.RoleManager;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.text.Editable;
import android.text.TextWatcher;
import android.view.KeyEvent;
import android.view.View;
import android.view.inputmethod.EditorInfo;
import android.view.inputmethod.InputMethodManager;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.ImageButton;
import android.widget.LinearLayout;
import android.widget.PopupMenu;
import android.widget.ProgressBar;
import android.widget.Toast;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class MainActivity extends Activity {
    private static final String HOME_URL = "https://www.google.com/";
    private static final String GOOGLE_SEARCH = "https://www.google.com/search?q=";
    private static final String PREFS = "syntax_prefs";
    private static final int REQ_ROLE_BROWSER = 1001;

    private static final List<String> TRACKERS = Arrays.asList(
            "doubleclick.net", "googlesyndication.com", "googleadservices.com",
            "google-analytics.com", "googletagmanager.com", "connect.facebook.net",
            "scorecardresearch.com", "taboola.com", "outbrain.com", "adnxs.com",
            "criteo.com", "hotjar.com", "mixpanel.com"
    );

    private static class TabItem {
        WebView webView;
        String title = "New Tab";
        String url = HOME_URL;
        boolean isPrivate;
        int blockedCount = 0;
    }

    private final List<TabItem> tabs = new ArrayList<>();
    private int activeIndex = 0;
    private boolean shieldEnabled = true;
    private boolean desktopMode = false;
    private String defaultMobileUA = "";

    private FrameLayout webContainer;
    private EditText urlInput;
    private ProgressBar progressBar;
    private Button btnShield;
    private Button btnTabs;
    private LinearLayout findBar;
    private EditText findInput;
    private SharedPreferences prefs;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);
        prefs = getSharedPreferences(PREFS, MODE_PRIVATE);
        shieldEnabled = prefs.getBoolean("shield_enabled", true);

        webContainer = findViewById(R.id.webContainer);
        urlInput = findViewById(R.id.urlInput);
        progressBar = findViewById(R.id.progressBar);
        btnShield = findViewById(R.id.btnShield);
        btnTabs = findViewById(R.id.btnTabs);
        findBar = findViewById(R.id.findBar);
        findInput = findViewById(R.id.findInput);

        ImageButton btnBack = findViewById(R.id.btnBack);
        ImageButton btnForward = findViewById(R.id.btnForward);
        ImageButton btnReload = findViewById(R.id.btnReload);
        ImageButton btnHome = findViewById(R.id.btnHome);
        ImageButton btnBookmark = findViewById(R.id.btnBookmark);
        ImageButton btnMenu = findViewById(R.id.btnMenu);

        String launchUrl = HOME_URL;
        if (getIntent() != null && getIntent().getData() != null) {
            launchUrl = getIntent().getData().toString();
        }
        createTab(launchUrl, false);

        urlInput.setOnEditorActionListener((v, actionId, event) -> {
            if (actionId == EditorInfo.IME_ACTION_GO ||
                    (event != null && event.getKeyCode() == KeyEvent.KEYCODE_ENTER && event.getAction() == KeyEvent.ACTION_DOWN)) {
                navigateActive(urlInput.getText().toString());
                hideKeyboard(urlInput);
                urlInput.clearFocus();
                return true;
            }
            return false;
        });

        btnBack.setOnClickListener(v -> {
            WebView wv = activeWebView();
            if (wv != null && wv.canGoBack()) wv.goBack();
        });
        btnForward.setOnClickListener(v -> {
            WebView wv = activeWebView();
            if (wv != null && wv.canGoForward()) wv.goForward();
        });
        btnReload.setOnClickListener(v -> {
            WebView wv = activeWebView();
            if (wv != null) wv.reload();
        });
        btnHome.setOnClickListener(v -> {
            WebView wv = activeWebView();
            if (wv != null) wv.loadUrl(HOME_URL);
        });

        btnShield.setOnClickListener(v -> {
            shieldEnabled = !shieldEnabled;
            prefs.edit().putBoolean("shield_enabled", shieldEnabled).apply();
            updateHeaderState();
            Toast.makeText(this, shieldEnabled ? "Syntax Shield ON" : "Syntax Shield OFF", Toast.LENGTH_SHORT).show();
        });

        btnBookmark.setOnClickListener(v -> toggleBookmark());
        btnTabs.setOnClickListener(v -> showTabsDialog());
        btnMenu.setOnClickListener(v -> showOverflowMenu(v));

        findViewById(R.id.btnFindClose).setOnClickListener(v -> {
            findBar.setVisibility(View.GONE);
            WebView wv = activeWebView();
            if (wv != null) wv.clearMatches();
            hideKeyboard(findInput);
        });
        findViewById(R.id.btnFindNext).setOnClickListener(v -> {
            WebView wv = activeWebView();
            if (wv != null) wv.findNext(true);
        });
        findViewById(R.id.btnFindPrev).setOnClickListener(v -> {
            WebView wv = activeWebView();
            if (wv != null) wv.findNext(false);
        });
        findInput.addTextChangedListener(new TextWatcher() {
            @Override public void beforeTextChanged(CharSequence s, int a, int b, int c) {}
            @Override public void onTextChanged(CharSequence s, int a, int b, int c) {
                WebView wv = activeWebView();
                if (wv != null) wv.findAllAsync(s.toString());
            }
            @Override public void afterTextChanged(Editable s) {}
        });

        maybePromptDefaultBrowser();
    }

    private void maybePromptDefaultBrowser() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            RoleManager rm = (RoleManager) getSystemService(ROLE_SERVICE);
            if (rm != null && rm.isRoleAvailable(RoleManager.ROLE_BROWSER) && !rm.isRoleHeld(RoleManager.ROLE_BROWSER)) {
                showDefaultPromptDialog();
            }
        } else if (!prefs.getBoolean("default_prompt_later", false)) {
            showDefaultPromptDialog();
        }
    }

    private void showDefaultPromptDialog() {
        new AlertDialog.Builder(this)
                .setTitle("Set Syntax as Default Browser")
                .setMessage("Open all web links smoothly in Syntax Browser with built-in Syntax Shield protection.")
                .setPositiveButton("Set up", (d, w) -> requestDefaultBrowser())
                .setNegativeButton("Set later", (d, w) -> prefs.edit().putBoolean("default_prompt_later", true).apply())
                .show();
    }

    private void requestDefaultBrowser() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            RoleManager rm = (RoleManager) getSystemService(ROLE_SERVICE);
            if (rm != null && rm.isRoleAvailable(RoleManager.ROLE_BROWSER)) {
                startActivityForResult(rm.createRequestRoleIntent(RoleManager.ROLE_BROWSER), REQ_ROLE_BROWSER);
                return;
            }
        }
        startActivity(new Intent(Settings.ACTION_MANAGE_DEFAULT_APPS_SETTINGS));
    }

    private void createTab(String url, boolean isPrivate) {
        TabItem tab = new TabItem();
        tab.isPrivate = isPrivate;
        tab.url = url;
        WebView wv = new WebView(this);
        WebSettings ws = wv.getSettings();
        ws.setJavaScriptEnabled(true);
        ws.setDomStorageEnabled(true);
        ws.setBuiltInZoomControls(true);
        ws.setDisplayZoomControls(false);
        if (defaultMobileUA.isEmpty()) defaultMobileUA = ws.getUserAgentString() + " Syntax/0.9.0-beta";
        applyUserAgent(ws);

        wv.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                if (shieldEnabled && !request.isForMainFrame()) {
                    String host = request.getUrl().toString().toLowerCase();
                    for (String t : TRACKERS) {
                        if (host.contains(t)) {
                            tab.blockedCount++;
                            runOnUiThread(() -> updateHeaderState());
                            return new WebResourceResponse("text/plain", "utf-8", new ByteArrayInputStream(new byte[0]));
                        }
                    }
                }
                return super.shouldInterceptRequest(view, request);
            }

            @Override
            public void onPageStarted(WebView view, String newUrl, Bitmap favicon) {
                tab.url = newUrl;
                if (activeTab() == tab && !urlInput.hasFocus()) urlInput.setText(newUrl);
            }

            @Override
            public void onPageFinished(WebView view, String newUrl) {
                tab.url = newUrl;
                tab.title = view.getTitle() != null ? view.getTitle() : newUrl;
                if (!tab.isPrivate) saveHistory(tab.title, newUrl);
                if (activeTab() == tab && !urlInput.hasFocus()) urlInput.setText(newUrl);
            }
        });

        wv.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onProgressChanged(WebView view, int newProgress) {
                if (activeTab() != tab) return;
                if (newProgress < 100) {
                    progressBar.setVisibility(View.VISIBLE);
                    progressBar.setProgress(newProgress);
                } else {
                    progressBar.setVisibility(View.GONE);
                }
            }
        });

        tab.webView = wv;
        tabs.add(tab);
        switchToTab(tabs.size() - 1);
        wv.loadUrl(url);
    }

    private void switchToTab(int idx) {
        if (idx < 0 || idx >= tabs.size()) return;
        activeIndex = idx;
        webContainer.removeAllViews();
        TabItem t = tabs.get(idx);
        webContainer.addView(t.webView);
        urlInput.setText(t.url);
        updateHeaderState();
    }

    private void updateHeaderState() {
        btnTabs.setText(String.valueOf(tabs.size()));
        TabItem t = activeTab();
        int count = t != null ? t.blockedCount : 0;
        btnShield.setText(shieldEnabled ? ("🛡️ " + count) : "🛡️ OFF");
    }

    private TabItem activeTab() {
        if (tabs.isEmpty()) return null;
        return tabs.get(Math.max(0, Math.min(activeIndex, tabs.size() - 1)));
    }

    private WebView activeWebView() {
        TabItem t = activeTab();
        return t != null ? t.webView : null;
    }

    private void navigateActive(String raw) {
        String input = raw == null ? "" : raw.trim();
        if (input.isEmpty()) return;
        String target;
        if (input.startsWith("http://") || input.startsWith("https://")) target = input;
        else if (!input.contains(" ") && input.contains(".")) target = "https://" + input;
        else target = GOOGLE_SEARCH + Uri.encode(input);
        WebView wv = activeWebView();
        if (wv != null) wv.loadUrl(target);
    }

    private void applyUserAgent(WebSettings ws) {
        if (desktopMode) {
            ws.setUserAgentString("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36 Syntax/0.9.0-beta");
            ws.setUseWideViewPort(true);
            ws.setLoadWithOverviewMode(true);
        } else {
            ws.setUserAgentString(defaultMobileUA);
            ws.setUseWideViewPort(false);
        }
    }

    private void showTabsDialog() {
        String[] labels = new String[tabs.size()];
        for (int i = 0; i < tabs.size(); i++) {
            TabItem t = tabs.get(i);
            labels[i] = (i == activeIndex ? "● " : "") + (t.isPrivate ? "[Private] " : "") + t.title;
        }
        new AlertDialog.Builder(this)
                .setTitle("Open Tabs (" + tabs.size() + ")")
                .setItems(labels, (d, which) -> switchToTab(which))
                .setPositiveButton("+ New Tab", (d, w) -> createTab(HOME_URL, false))
                .setNeutralButton("Close Current", (d, w) -> {
                    if (tabs.size() > 1) {
                        tabs.remove(activeIndex);
                        switchToTab(Math.max(0, activeIndex - 1));
                    } else {
                        activeWebView().loadUrl(HOME_URL);
                    }
                })
                .show();
    }

    private void showOverflowMenu(View anchor) {
        PopupMenu pm = new PopupMenu(this, anchor);
        pm.getMenu().add(0, 1, 0, "New Tab");
        pm.getMenu().add(0, 2, 1, "New Private Tab");
        pm.getMenu().add(0, 3, 2, "Bookmarks");
        pm.getMenu().add(0, 4, 3, "History");
        pm.getMenu().add(0, 5, 4, "Find in Page");
        pm.getMenu().add(0, 6, 5, desktopMode ? "✓ Desktop Site" : "Desktop Site");
        pm.getMenu().add(0, 7, 6, "Set as Default Browser");
        pm.setOnMenuItemClickListener(item -> {
            switch (item.getItemId()) {
                case 1: createTab(HOME_URL, false); return true;
                case 2: createTab(HOME_URL, true); return true;
                case 3: showSavedList("Bookmarks", "bookmarks"); return true;
                case 4: showSavedList("History", "history"); return true;
                case 5:
                    findBar.setVisibility(View.VISIBLE);
                    findInput.requestFocus();
                    return true;
                case 6:
                    desktopMode = !desktopMode;
                    WebView wv = activeWebView();
                    if (wv != null) { applyUserAgent(wv.getSettings()); wv.reload(); }
                    return true;
                case 7: requestDefaultBrowser(); return true;
            }
            return false;
        });
        pm.show();
    }

    private void toggleBookmark() {
        TabItem t = activeTab();
        if (t == null) return;
        try {
            JSONArray arr = new JSONArray(prefs.getString("bookmarks", "[]"));
            JSONObject obj = new JSONObject();
            obj.put("title", t.title);
            obj.put("url", t.url);
            arr.put(obj);
            prefs.edit().putString("bookmarks", arr.toString()).apply();
            Toast.makeText(this, "Bookmarked!", Toast.LENGTH_SHORT).show();
        } catch (Exception ignored) {}
    }

    private void saveHistory(String title, String url) {
        try {
            JSONArray arr = new JSONArray(prefs.getString("history", "[]"));
            if (arr.length() > 0 && url.equals(arr.getJSONObject(0).optString("url"))) return;
            JSONArray next = new JSONArray();
            JSONObject obj = new JSONObject();
            obj.put("title", title);
            obj.put("url", url);
            next.put(obj);
            for (int i = 0; i < Math.min(arr.length(), 49); i++) next.put(arr.getJSONObject(i));
            prefs.edit().putString("history", next.toString()).apply();
        } catch (Exception ignored) {}
    }

    private void showSavedList(String heading, String key) {
        try {
            JSONArray arr = new JSONArray(prefs.getString(key, "[]"));
            if (arr.length() == 0) {
                Toast.makeText(this, heading + " is empty.", Toast.LENGTH_SHORT).show();
                return;
            }
            String[] titles = new String[arr.length()];
            String[] urls = new String[arr.length()];
            for (int i = 0; i < arr.length(); i++) {
                JSONObject o = arr.getJSONObject(i);
                titles[i] = o.optString("title", o.optString("url"));
                urls[i] = o.optString("url");
            }
            new AlertDialog.Builder(this)
                    .setTitle(heading)
                    .setItems(titles, (d, which) -> activeWebView().loadUrl(urls[which]))
                    .setNegativeButton("Clear", (d, w) -> prefs.edit().putString(key, "[]").apply())
                    .show();
        } catch (Exception ignored) {}
    }

    private void hideKeyboard(View view) {
        InputMethodManager imm = (InputMethodManager) getSystemService(Context.INPUT_METHOD_SERVICE);
        if (imm != null) imm.hideSoftInputFromWindow(view.getWindowToken(), 0);
    }

    @Override
    public void onBackPressed() {
        WebView wv = activeWebView();
        if (wv != null && wv.canGoBack()) wv.goBack();
        else super.onBackPressed();
    }
}
