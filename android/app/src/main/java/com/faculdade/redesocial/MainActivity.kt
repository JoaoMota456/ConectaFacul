package com.faculdade.redesocial

import android.os.Bundle
import com.getcapacitor.BridgeActivity

class MainActivity : BridgeActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        registerPlugin(SocialNativePlugin::class.java)
        super.onCreate(savedInstanceState)
    }
}
