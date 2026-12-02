package com.faculdade.redesocial

import android.content.Intent
import android.os.Build
import android.widget.Toast
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin

@CapacitorPlugin(name = "SocialNative")
class SocialNativePlugin : Plugin() {

    @PluginMethod
    fun sharePost(call: PluginCall) {
        val title = call.getString("title") ?: "ConectaFacul"
        val text = call.getString("text") ?: ""

        val sendIntent = Intent(Intent.ACTION_SEND).apply {
            type = "text/plain"
            putExtra(Intent.EXTRA_SUBJECT, title)
            putExtra(Intent.EXTRA_TEXT, "$title\n\n$text")
        }

        val chooser = Intent.createChooser(sendIntent, "Compartilhar publicação")
        activity.runOnUiThread {
            activity.startActivity(chooser)
        }

        val result = JSObject().apply {
            put("shared", true)
        }
        call.resolve(result)
    }

    @PluginMethod
    fun showNativeToast(call: PluginCall) {
        val message = call.getString("message") ?: ""
        activity.runOnUiThread {
            Toast.makeText(context, message, Toast.LENGTH_SHORT).show()
        }
        call.resolve()
    }

    @PluginMethod
    fun getDeviceSummary(call: PluginCall) {
        val result = JSObject().apply {
            put("model", "${Build.MANUFACTURER} ${Build.MODEL}")
            put("androidVersion", Build.VERSION.RELEASE)
            put("platform", "Android (Kotlin)")
        }
        call.resolve(result)
    }
}
