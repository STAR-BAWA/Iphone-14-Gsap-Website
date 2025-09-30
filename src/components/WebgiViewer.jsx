import React from 'react'
import  { useRef,useState,useCallback,forwardRef,useImperativeHandle,useEffect } from 'react';

import gsap from  'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
    ViewerApp,
    AssetManagerPlugin,
    GBufferPlugin,
    timeout,
    ProgressivePlugin,
    TonemapPlugin,
    SSRPlugin,
    SSAOPlugin,
    DiamondPlugin,
    FrameFadePlugin,
    GLTFAnimationPlugin,
    GroundPlugin,
    BloomPlugin,
    TemporalAAPlugin,
    AnisotropyPlugin,
    GammaCorrectionPlugin,

    addBasePlugins,
    TweakpaneUiPlugin, AssetManagerBasicPopupPlugin, CanvasSnipperPlugin,

    mobileAndTabletCheck,
    
} from "webgi";

function WebgiViewer() {
    const canvasRef = useRef(null);
    
    const setupViewer = useCallback(async () => {
        // Initialize the viewer
        const viewer = new ViewerApp({
            canvas:canvasRef.current,

        })
    
        viewer.renderer.renderScale = Math.min(window.devicePixelRatio, 2)
       
        const manager=await viewer.addPlugin(AssetManagerPlugin);
        
        // or use this to add all main ones at once.
        await addBasePlugins(viewer) // check the source: https://codepen.io/repalash/pen/JjLxGmy for the list of plugins added.
        
        await manager.addFromPath("scene-black.glb")
        // Required for downloading files from the UI
        // await viewer.addPlugin(FileTransferPlugin) // Not available in this version
    
        // Add more plugins not available in base, like CanvasSnipperPlugin which has helpers to download an image of the canvas.
        await viewer.addPlugin(CanvasSnipperPlugin)
    
        // Import and add a GLB file.
        // await viewer.load("./classic-watch.glb") // Not available in this version
    
        // Load an environment map if not set in the glb file
        // await viewer.setEnvironmentMap("./assets/environment.hdr");
    
        // Add some UI for tweak and testing.
        const uiPlugin = await viewer.addPlugin(TweakpaneUiPlugin)
        // Add plugins to the UI to see their settings.
        uiPlugin.setupPlugins(TonemapPlugin, CanvasSnipperPlugin)
    
    }, []);

    useEffect(() => {
        setupViewer();
    }, [setupViewer]);

    return (
    <div id="webgi-canvas-container">
        <canvas id="webgi-canvas" ref={canvasRef}/> 
    </div>
  )
}

export default WebgiViewer