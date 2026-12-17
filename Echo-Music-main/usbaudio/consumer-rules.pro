# Keep classes and constructors looked up from jni_bridge.cpp.
-keep class BeatFlow.music.usbaudio.model.DacFormat { <init>(...); }
-keep class BeatFlow.music.usbaudio.model.DacCapabilities { <init>(...); }

# Keep names used by the exported JNI method symbols.
-keepclasseswithmembernames class BeatFlow.music.usbaudio.UsbAudioDriver { native <methods>; }
