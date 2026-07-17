import{t as e}from"./shaderStore-D-XQlhUT.js";import"./bonesDeclaration-CrF4NLLU.js";import"./bakedVertexAnimation-7gqPJZ6e.js";import"./morphTargetsVertexGlobalDeclaration-DNBDgaf2.js";import"./morphTargetsVertexDeclaration-CiBt_l6D.js";import"./instancesDeclaration-DWorEgDR.js";import"./morphTargetsVertexGlobal-CH8bCQ4f.js";import"./morphTargetsVertex-CZaGffrV.js";import"./instancesVertex-DA1m2Zxy.js";import"./bonesVertex-Dh0ji-iz.js";var t=`pickingVertexShader`,n=`attribute position: vec3f;
#if defined(INSTANCES)
attribute instanceMeshID: vec4f;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<morphTargetsVertexGlobalDeclaration>
#include<morphTargetsVertexDeclaration>[0..maxSimultaneousMorphTargets]
#include<instancesDeclaration>
uniform viewProjection: mat4x4f;
#if defined(INSTANCES)
varying vMeshID: vec4f;
#endif
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#include<morphTargetsVertexGlobal>
#include<morphTargetsVertex>[0..maxSimultaneousMorphTargets]
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
var worldPos: vec4f=finalWorld*vec4f(input.position,1.0);vertexOutputs.position=uniforms.viewProjection*worldPos;
#if defined(INSTANCES)
vertexOutputs.vMeshID=input.instanceMeshID;
#endif
}`;e.ShadersStoreWGSL[t]||(e.ShadersStoreWGSL[t]=n);var r={name:t,shader:n};export{r as t};