import{t as e}from"./shaderStore-D-XQlhUT.js";import"./bonesDeclaration-nsPPRupf.js";import"./bakedVertexAnimation-DYZi4My4.js";import"./morphTargetsVertexGlobalDeclaration-CZXFlf_m.js";import"./morphTargetsVertexDeclaration-C6fFnnGK.js";import"./instancesDeclaration-B_vMdLHG.js";import"./morphTargetsVertexGlobal-Bo-wqe4M.js";import"./morphTargetsVertex-Bs3FaLK3.js";import"./instancesVertex-zU3shAHE.js";import"./bonesVertex-BZbvWQw2.js";var t=`pickingVertexShader`,n=`attribute vec3 position;
#if defined(INSTANCES)
attribute vec4 instanceMeshID;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<morphTargetsVertexGlobalDeclaration>
#include<morphTargetsVertexDeclaration>[0..maxSimultaneousMorphTargets]
#include<instancesDeclaration>
uniform mat4 viewProjection;
#if defined(INSTANCES)
varying vec4 vMeshID;
#endif
void main(void) {
#include<morphTargetsVertexGlobal>
#include<morphTargetsVertex>[0..maxSimultaneousMorphTargets]
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(position,1.0);gl_Position=viewProjection*worldPos;
#if defined(INSTANCES)
vMeshID=instanceMeshID;
#endif
}`;e.ShadersStore[t]||(e.ShadersStore[t]=n);var r={name:t,shader:n};export{r as t};