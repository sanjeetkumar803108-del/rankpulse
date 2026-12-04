# RankPulse Release R8 / ProGuard Hardening Rules
-repackageclasses 'o'
-allowaccessmodification
-optimizationpasses 5

# Strip debug/verbose/info logs in release APKs
-assumenosideeffects class android.util.Log {
    public static boolean isLoggable(java.lang.String, int);
    public static int v(...);
    public static int i(...);
    public static int d(...);
}

# Keep Capacitor bridge & plugin annotations intact
-keepattributes *Annotation*
-keep class com.getcapacitor.** { *; }
-keepclassmembers class * {
    @com.getcapacitor.PluginMethod <methods>;
}
-keepclassmembers class com.rankpulse.app.MainActivity {
    public *;
}

# Keep Firebase & Google Play Services reflection classes
-keep class com.google.firebase.** { *; }
-dontwarn com.google.firebase.**
-dontwarn com.google.android.gms.**
