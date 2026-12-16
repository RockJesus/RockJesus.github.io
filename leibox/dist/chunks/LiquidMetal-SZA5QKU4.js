"use client";import{a as ra}from"./chunk-NFV3FAGK.js";import"./chunk-XWW6IREO.js";import{a as ht,b as mt}from"./chunk-Y47UWM6P.js";import{c as we}from"./chunk-D4VQSCNX.js";var Tt=we(ht(),1);var jo=we(ht(),1),ye=we(mt(),1),Fe=we(ht(),1);var xe=we(mt(),1),W=we(ht(),1);function xr(e){let t=e.replace("#","");(t.length===3||t.length===4)&&(t=t.split("").map(o=>o+o).join(""));let r=t.length>=8?parseInt(t.slice(6,8),16)/255:1;return[parseInt(t.slice(0,2),16)/255,parseInt(t.slice(2,4),16)/255,parseInt(t.slice(4,6),16)/255,r]}function so(e,t,r){e/=255,t/=255,r/=255;let o=Math.max(e,t,r),n=Math.min(e,t,r),i=o-n,a=0,l=o===0?0:i/o;return i!==0&&(o===e?a=((t-r)/i+6)%6:o===t?a=(r-e)/i+2:a=(e-t)/i+4,a/=6),[a,l,o]}function lo(e,t,r){let o=Math.floor(e*6),n=e*6-o,i=r*(1-t),a=r*(1-n*t),l=r*(1-(1-n)*t),s=0,c=0,d=0;switch(o%6){case 0:s=r,c=l,d=i;break;case 1:s=a,c=r,d=i;break;case 2:s=i,c=r,d=l;break;case 3:s=i,c=a,d=r;break;case 4:s=l,c=i,d=r;break;case 5:s=r,c=i,d=a;break}return[Math.round(s*255),Math.round(c*255),Math.round(d*255)]}var oa=66,aa=66,ia=1500,sa=1,vr=16,la=96,ca=2,ua=0;var da=1;var St={colorBack:"#00000000",speed:1,repetition:1.5,softness:.05,shiftRed:.3,shiftBlue:.3,distortion:.1,contour:.4,angle:90,shape:ua,scale:1,rotation:0,offsetX:0,offsetY:0,originX:.5,originY:.5,worldWidth:0,worldHeight:0,fit:da},ha={name:"chromatic",modes:{dark:{...St,colorTint:"#88ccff2e",shiftRed:.75,shiftBlue:.75,repetition:2,softness:.09,shaderOpacity:1},light:{...St,colorTint:"#66b0ff99",shiftRed:.6,shiftBlue:.6,shaderOpacity:1}}},ma={name:"silver",modes:{dark:{...St,colorTint:"#ffffff66",shaderOpacity:.88},light:{...St,colorTint:"#ffffff40",shaderOpacity:1}}},fa={name:"gold",modes:{dark:{...St,colorTint:"#ffcc55cc",speed:.85,shaderOpacity:.92},light:{...St,colorTint:"#f7d488aa",shaderOpacity:1}}},co={chromatic:ha,silver:ma,gold:fa},pa=`
#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846
`,ga=`
vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}
`,xa=`
  color += 1. / 256. * (fract(sin(dot(.014 * gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453123) - .5);
`,va=`
vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
    -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
    + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy),
      dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
`,ba=`#version 300 es
precision mediump float;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform vec2 u_resolution;
uniform float u_time;

uniform vec4 u_colorBack;
uniform vec4 u_colorTint;

uniform float u_softness;
uniform float u_repetition;
uniform float u_shiftRed;
uniform float u_shiftBlue;
uniform float u_distortion;
uniform float u_contour;
uniform float u_angle;

uniform float u_shape;
uniform bool u_isImage;

in vec2 v_objectUV;
in vec2 v_responsiveUV;
in vec2 v_responsiveBoxGivenSize;
in vec2 v_imageUV;

out vec4 fragColor;

${pa}
${ga}
${va}

float getColorChanges(float c1, float c2, float stripe_p, vec3 w, float blur, float bump, float tint) {

  float ch = mix(c2, c1, smoothstep(.0, 2. * blur, stripe_p));

  float border = w[0];
  ch = mix(ch, c2, smoothstep(border, border + 2. * blur, stripe_p));

  if (u_isImage == true) {
    bump = smoothstep(.2, .8, bump);
  }
  border = w[0] + .4 * (1. - bump) * w[1];
  ch = mix(ch, c1, smoothstep(border, border + 2. * blur, stripe_p));

  border = w[0] + .5 * (1. - bump) * w[1];
  ch = mix(ch, c2, smoothstep(border, border + 2. * blur, stripe_p));

  border = w[0] + w[1];
  ch = mix(ch, c1, smoothstep(border, border + 2. * blur, stripe_p));

  float gradient_t = (stripe_p - w[0] - w[1]) / w[2];
  float gradient = mix(c1, c2, smoothstep(0., 1., gradient_t));
  ch = mix(ch, gradient, smoothstep(border, border + .5 * blur, stripe_p));

  // Tint color is applied with color burn blending
  ch = mix(ch, 1. - min(1., (1. - ch) / max(tint, 0.0001)), u_colorTint.a);
  return ch;
}

float getImgFrame(vec2 uv, float th) {
  float frame = 1.;
  frame *= smoothstep(0., th, uv.y);
  frame *= 1.0 - smoothstep(1. - th, 1., uv.y);
  frame *= smoothstep(0., th, uv.x);
  frame *= 1.0 - smoothstep(1. - th, 1., uv.x);
  return frame;
}

float blurEdge3x3(sampler2D tex, vec2 uv, vec2 dudx, vec2 dudy, float radius, float centerSample) {
  vec2 texel = 1.0 / vec2(textureSize(tex, 0));
  vec2 r = radius * texel;

  float w1 = 1.0, w2 = 2.0, w4 = 4.0;
  float norm = 16.0;
  float sum = w4 * centerSample;

  sum += w2 * textureGrad(tex, uv + vec2(0.0, -r.y), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(0.0, r.y), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(-r.x, 0.0), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(r.x, 0.0), dudx, dudy).r;

  sum += w1 * textureGrad(tex, uv + vec2(-r.x, -r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, -r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(-r.x, r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, r.y), dudx, dudy).r;

  return sum / norm;
}

float lst(float edge0, float edge1, float x) {
  return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

void main() {

  const float firstFrameOffset = 2.8;
  float t = .3 * (u_time + firstFrameOffset);

  vec2 uv = v_imageUV;
  vec2 dudx = dFdx(v_imageUV);
  vec2 dudy = dFdy(v_imageUV);
  vec4 img = textureGrad(u_image, uv, dudx, dudy);

  if (u_isImage == false) {
    uv = v_objectUV + .5;
    uv.y = 1. - uv.y;
  }

  float cycleWidth = u_repetition;
  float edge = 0.;
  float contOffset = 1.;

  vec2 rotatedUV = uv - vec2(.5);
  float angle = (-u_angle + 70.) * PI / 180.;
  float cosA = cos(angle);
  float sinA = sin(angle);
  rotatedUV = vec2(
  rotatedUV.x * cosA - rotatedUV.y * sinA,
  rotatedUV.x * sinA + rotatedUV.y * cosA
  ) + vec2(.5);

  if (u_isImage == true) {
    float edgeRaw = img.r;
    edge = blurEdge3x3(u_image, uv, dudx, dudy, 6., edgeRaw);
    edge = pow(edge, 1.6);
    edge *= mix(0.0, 1.0, smoothstep(0.0, 0.4, u_contour));
  } else {
    if (u_shape < 1.) {
      // full-fill on canvas
      vec2 borderUV = v_responsiveUV + .5;
      float ratio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
      vec2 mask = min(borderUV, 1. - borderUV);
      vec2 pixel_thickness = min(250. / v_responsiveBoxGivenSize, vec2(.5));
      float maskX = smoothstep(0.0, pixel_thickness.x, mask.x);
      float maskY = smoothstep(0.0, pixel_thickness.y, mask.y);
      maskX = pow(maskX, .25);
      maskY = pow(maskY, .25);
      edge = clamp(1. - maskX * maskY, 0., 1.);

      uv = v_responsiveUV;
      if (ratio > 1.) {
        uv.y /= ratio;
      } else {
        uv.x *= ratio;
      }
      uv += .5;
      uv.y = 1. - uv.y;

      cycleWidth *= 2.;
      contOffset = 1.5;

    } else if (u_shape < 2.) {
      // circle
      vec2 shapeUV = uv - .5;
      shapeUV *= .67;
      edge = pow(clamp(3. * length(shapeUV), 0., 1.), 18.);
    } else if (u_shape < 3.) {
      // daisy
      vec2 shapeUV = uv - .5;
      shapeUV *= 1.68;

      float r = length(shapeUV) * 2.;
      float a = atan(shapeUV.y, shapeUV.x) + .2;
      r *= (1. + .05 * sin(3. * a + 2. * t));
      float f = abs(cos(a * 3.));
      edge = smoothstep(f, f + .7, r);
      edge *= edge;

      uv *= .8;
      cycleWidth *= 1.6;

    } else if (u_shape < 4.) {
      // diamond
      vec2 shapeUV = uv - .5;
      shapeUV = rotate(shapeUV, .25 * PI);
      shapeUV *= 1.42;
      shapeUV += .5;
      vec2 mask = min(shapeUV, 1. - shapeUV);
      vec2 pixel_thickness = vec2(.15);
      float maskX = smoothstep(0.0, pixel_thickness.x, mask.x);
      float maskY = smoothstep(0.0, pixel_thickness.y, mask.y);
      maskX = pow(maskX, .25);
      maskY = pow(maskY, .25);
      edge = clamp(1. - maskX * maskY, 0., 1.);
    } else if (u_shape < 5.) {
      // metaballs
      vec2 shapeUV = uv - .5;
      shapeUV *= 1.3;
      edge = 0.;
      for (int i = 0; i < 5; i++) {
        float fi = float(i);
        float speed = 1.5 + 2./3. * sin(fi * 12.345);
        float angle = -fi * 1.5;
        vec2 dir1 = vec2(cos(angle), sin(angle));
        vec2 dir2 = vec2(cos(angle + 1.57), sin(angle + 1.));
        vec2 traj = .4 * (dir1 * sin(t * speed + fi * 1.23) + dir2 * cos(t * (speed * 0.7) + fi * 2.17));
        float d = length(shapeUV + traj);
        edge += pow(1.0 - clamp(d, 0.0, 1.0), 4.0);
      }
      edge = 1. - smoothstep(.65, .9, edge);
      edge = pow(edge, 4.);
    }

    edge = mix(smoothstep(.9 - 2. * fwidth(edge), .9, edge), edge, smoothstep(0.0, 0.4, u_contour));

  }

  float opacity = 0.;
  if (u_isImage == true) {
    opacity = img.g;
    float frame = getImgFrame(v_imageUV, 0.);
    opacity *= frame;
  } else {
    opacity = 1. - smoothstep(.9 - 2. * fwidth(edge), .9, edge);
    if (u_shape < 2.) {
      edge = 1.2 * edge;
    } else if (u_shape < 5.) {
      edge = 1.8 * pow(edge, 1.5);
    }
  }

  float diagBLtoTR = rotatedUV.x - rotatedUV.y;
  float diagTLtoBR = rotatedUV.x + rotatedUV.y;

  vec3 color = vec3(0.);
  vec3 color1 = vec3(.98, 0.98, 1.);
  vec3 color2 = vec3(.1, .1, .1 + .1 * smoothstep(.7, 1.3, diagTLtoBR));

  vec2 grad_uv = uv - .5;

  float dist = length(grad_uv + vec2(0., .2 * diagBLtoTR));
  grad_uv = rotate(grad_uv, (.25 - .2 * diagBLtoTR) * PI);
  float direction = grad_uv.x;

  float bump = pow(1.8 * dist, 1.2);
  bump = 1. - bump;
  bump *= pow(uv.y, .3);


  float thin_strip_1_ratio = .12 / cycleWidth * (1. - .4 * bump);
  float thin_strip_2_ratio = .07 / cycleWidth * (1. + .4 * bump);
  float wide_strip_ratio = (1. - thin_strip_1_ratio - thin_strip_2_ratio);

  float thin_strip_1_width = cycleWidth * thin_strip_1_ratio;
  float thin_strip_2_width = cycleWidth * thin_strip_2_ratio;

  float noise = snoise(uv - t);

  edge += (1. - edge) * u_distortion * noise;

  direction += diagBLtoTR;
  float contour = 0.;
  direction -= 2. * noise * diagBLtoTR * (smoothstep(0., 1., edge) * (1.0 - smoothstep(0., 1., edge)));
  direction *= mix(1., 1. - edge, smoothstep(.5, 1., u_contour));
  direction -= 1.7 * edge * smoothstep(.5, 1., u_contour);
  direction += .2 * pow(u_contour, 4.) * (1.0 - smoothstep(0., 1., edge));

  bump *= clamp(pow(uv.y, .1), .3, 1.);
  direction *= (.1 + (1.1 - edge) * bump);

  direction *= (.4 + .6 * (1.0 - smoothstep(.5, 1., edge)));
  direction += .18 * (smoothstep(.1, .2, uv.y) * (1.0 - smoothstep(.2, .4, uv.y)));
  direction += .03 * (smoothstep(.1, .2, 1. - uv.y) * (1.0 - smoothstep(.2, .4, 1. - uv.y)));

  direction *= (.5 + .5 * pow(uv.y, 2.));
  direction *= cycleWidth;
  direction -= t;


  float colorDispersion = (1. - bump);
  colorDispersion = clamp(colorDispersion, 0., 1.);
  float dispersionRed = colorDispersion;
  dispersionRed += .03 * bump * noise;
  dispersionRed += 5. * (smoothstep(-.1, .2, uv.y) * (1.0 - smoothstep(.1, .5, uv.y))) * (smoothstep(.4, .6, bump) * (1.0 - smoothstep(.4, 1., bump)));
  dispersionRed -= diagBLtoTR;

  float dispersionBlue = colorDispersion;
  dispersionBlue *= 1.3;
  dispersionBlue += (smoothstep(0., .4, uv.y) * (1.0 - smoothstep(.1, .8, uv.y))) * (smoothstep(.4, .6, bump) * (1.0 - smoothstep(.4, .8, bump)));
  dispersionBlue -= .2 * edge;

  dispersionRed *= (u_shiftRed / 20.);
  dispersionBlue *= (u_shiftBlue / 20.);

  float blur = 0.;
  float rExtraBlur = 0.;
  float gExtraBlur = 0.;
  if (u_isImage == true) {
    float softness = 0.05 * u_softness;
    blur = softness + .5 * smoothstep(1., 10., u_repetition) * smoothstep(.0, 1., edge);
    float smallCanvasT = 1.0 - smoothstep(100., 500., min(u_resolution.x, u_resolution.y));
    blur += smallCanvasT * smoothstep(.0, 1., edge);
    rExtraBlur = softness * (0.05 + .1 * (u_shiftRed / 20.) * bump);
    gExtraBlur = softness * 0.05 / max(0.001, abs(1. - diagBLtoTR));
  } else {
    blur = u_softness / 15. + .3 * contour;
  }

  vec3 w = vec3(thin_strip_1_width, thin_strip_2_width, wide_strip_ratio);
  w[1] -= .02 * smoothstep(.0, 1., edge + bump);
  float stripe_r = fract(direction + dispersionRed);
  float r = getColorChanges(color1.r, color2.r, stripe_r, w, blur + fwidth(stripe_r) + rExtraBlur, bump, u_colorTint.r);
  float stripe_g = fract(direction);
  float g = getColorChanges(color1.g, color2.g, stripe_g, w, blur + fwidth(stripe_g) + gExtraBlur, bump, u_colorTint.g);
  float stripe_b = fract(direction - dispersionBlue);
  float b = getColorChanges(color1.b, color2.b, stripe_b, w, blur + fwidth(stripe_b), bump, u_colorTint.b);

  color = vec3(r, g, b);
  color *= opacity;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1. - opacity);
  opacity = opacity + u_colorBack.a * (1. - opacity);

  ${xa}

  fragColor = vec4(color, opacity);
}
`,wa=`#version 300 es
precision mediump float;

layout(location = 0) in vec4 a_position;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_imageAspectRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;
uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

out vec2 v_objectUV;
out vec2 v_objectBoxSize;
out vec2 v_responsiveUV;
out vec2 v_responsiveBoxGivenSize;
out vec2 v_patternUV;
out vec2 v_patternBoxSize;
out vec2 v_imageUV;

vec3 getBoxSize(float boxRatio, vec2 givenBoxSize) {
  vec2 box = vec2(0.);
  // fit = none
  box.x = boxRatio * min(givenBoxSize.x / boxRatio, givenBoxSize.y);
  float noFitBoxWidth = box.x;
  if (u_fit == 1.) { // fit = contain
    box.x = boxRatio * min(u_resolution.x / boxRatio, u_resolution.y);
  } else if (u_fit == 2.) { // fit = cover
    box.x = boxRatio * max(u_resolution.x / boxRatio, u_resolution.y);
  }
  box.y = box.x / boxRatio;
  return vec3(box, noFitBoxWidth);
}

void main() {
  gl_Position = a_position;

  vec2 uv = gl_Position.xy * .5;
  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
  givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
  float r = u_rotation * 3.14159265358979323846 / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);


  // ===================================================

  float fixedRatio = 1.;
  vec2 fixedRatioBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );

  v_objectBoxSize = getBoxSize(fixedRatio, fixedRatioBoxGivenSize).xy;
  vec2 objectWorldScale = u_resolution.xy / v_objectBoxSize;

  v_objectUV = uv;
  v_objectUV *= objectWorldScale;
  v_objectUV += boxOrigin * (objectWorldScale - 1.);
  v_objectUV += graphicOffset;
  v_objectUV /= u_scale;
  v_objectUV = graphicRotation * v_objectUV;

  // ===================================================

  v_responsiveBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  float responsiveRatio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
  vec2 responsiveBoxSize = getBoxSize(responsiveRatio, v_responsiveBoxGivenSize).xy;
  vec2 responsiveBoxScale = u_resolution.xy / responsiveBoxSize;

  v_responsiveUV = uv;
  v_responsiveUV *= responsiveBoxScale;
  v_responsiveUV += boxOrigin * (responsiveBoxScale - 1.);
  v_responsiveUV += graphicOffset;
  v_responsiveUV /= u_scale;
  v_responsiveUV.x *= responsiveRatio;
  v_responsiveUV = graphicRotation * v_responsiveUV;
  v_responsiveUV.x /= responsiveRatio;

  // ===================================================

  float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
  vec2 patternBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  patternBoxRatio = patternBoxGivenSize.x / patternBoxGivenSize.y;

  vec3 boxSizeData = getBoxSize(patternBoxRatio, patternBoxGivenSize);
  v_patternBoxSize = boxSizeData.xy;
  float patternBoxNoFitBoxWidth = boxSizeData.z;
  vec2 patternBoxScale = u_resolution.xy / v_patternBoxSize;

  v_patternUV = uv;
  v_patternUV += graphicOffset / patternBoxScale;
  v_patternUV += boxOrigin;
  v_patternUV -= boxOrigin / patternBoxScale;
  v_patternUV *= u_resolution.xy;
  v_patternUV /= u_pixelRatio;
  if (u_fit > 0.) {
    v_patternUV *= (patternBoxNoFitBoxWidth / v_patternBoxSize.x);
  }
  v_patternUV /= u_scale;
  v_patternUV = graphicRotation * v_patternUV;
  v_patternUV += boxOrigin / patternBoxScale;
  v_patternUV -= boxOrigin;
  // x100 is a default multiplier between vertex and fragmant shaders
  // we use it to avoid UV presision issues
  v_patternUV *= .01;

  // ===================================================

  vec2 imageBoxSize;
  if (u_fit == 1.) { // contain
    imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else if (u_fit == 2.) { // cover
    imageBoxSize.x = max(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else {
    imageBoxSize.x = min(10.0, 10.0 / u_imageAspectRatio * u_imageAspectRatio);
  }
  imageBoxSize.y = imageBoxSize.x / u_imageAspectRatio;
  vec2 imageBoxScale = u_resolution.xy / imageBoxSize;

  v_imageUV = uv;
  v_imageUV *= imageBoxScale;
  v_imageUV += boxOrigin * (imageBoxScale - 1.);
  v_imageUV += graphicOffset;
  v_imageUV /= u_scale;
  v_imageUV.x *= u_imageAspectRatio;
  v_imageUV = graphicRotation * v_imageUV;
  v_imageUV.x /= u_imageAspectRatio;

  v_imageUV += .5;
  v_imageUV.y = 1. - v_imageUV.y;
}`,ya=ba;function br(e,t,r){let o=e.createShader(t);if(!o)throw new Error("metal-fx: gl.createShader returned null");if(e.shaderSource(o,r),e.compileShader(o),!e.getShaderParameter(o,e.COMPILE_STATUS)){let n=e.getShaderInfoLog(o);throw e.deleteShader(o),new Error(`metal-fx: shader compile failed: ${n??"(no info log)"}`)}return o}function Ma(e,t,r){let o=e.createProgram();if(!o)throw new Error("metal-fx: gl.createProgram returned null");if(e.attachShader(o,t),e.attachShader(o,r),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)){let n=e.getProgramInfoLog(o);throw e.deleteProgram(o),new Error(`metal-fx: program link failed: ${n??"(no info log)"}`)}return o}var uo=140,ho=40,mo=1.6,fo=1.3,M=null,ft=null;function tr(){var e;if(ft!==null)return ft;if(typeof document>"u")return ft=!1;try{let t=document.createElement("canvas").getContext("webgl2");ft=!!t,(e=t?.getExtension("WEBGL_lose_context"))==null||e.loseContext()}catch{ft=!1}return ft}var Un=null;function _a(e){Un=e}var Sa=["u_resolution","u_time","u_pixelRatio","u_colorBack","u_colorTint","u_repetition","u_softness","u_shiftRed","u_shiftBlue","u_distortion","u_contour","u_angle","u_shape","u_isImage","u_image","u_originX","u_originY","u_worldWidth","u_worldHeight","u_fit","u_scale","u_rotation","u_offsetX","u_offsetY","u_imageAspectRatio"];function wr(e){e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA);let t=br(e,e.VERTEX_SHADER,wa),r=br(e,e.FRAGMENT_SHADER,ya),o=Ma(e,t,r);e.useProgram(o);let n=e.createBuffer();if(!n)throw new Error("metal-fx: gl.createBuffer returned null");e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),e.STATIC_DRAW);let i=e.getAttribLocation(o,"a_position");e.enableVertexAttribArray(i),e.vertexAttribPointer(i,2,e.FLOAT,!1,0,0);let a={};for(let s of Sa)a[s]=e.getUniformLocation(o,s);let l=e.createTexture();return l&&(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,l),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),a.u_image&&e.uniform1i(a.u_image,0)),{program:o,buffer:n,uniforms:a,dummyTexture:l}}function po(){if(M)return M;let e=Math.min(ca,typeof window<"u"&&window.devicePixelRatio||1),t=Math.round(la*e),r=typeof OffscreenCanvas<"u",o,n;if(r)o=new OffscreenCanvas(t,t),n=o.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});else{let u=document.createElement("canvas");u.width=t,u.height=t,n=u.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,preserveDrawingBuffer:!0}),o=u}if(!n)throw new Error("metal-fx: WebGL2 not supported");let{program:i,buffer:a,uniforms:l,dummyTexture:s}=wr(n),c=u=>{u.preventDefault(),M&&(M.contextLost=!0)},d=()=>{if(!M)return;let u=wr(M.gl);M.program=u.program,M.buffer=u.buffer,M.uniforms=u.uniforms,M.dummyTexture=u.dummyTexture,M.presetDirty=!0,M.contextLost=!1,Un?.()};return o.addEventListener("webglcontextlost",c,!1),o.addEventListener("webglcontextrestored",d,!1),M={glCanvas:o,gl:n,program:i,buffer:a,uniforms:l,dummyTexture:s,preset:co.chromatic.modes.dark,presetDirty:!0,contextLost:!1,useOffscreen:r,frameBitmap:null,startMs:performance.now(),pausedMs:0,pausedAtMs:null,rafId:0,dpr:e,instances:new Set,frameCount:0,glowQueue:[],glowIdx:0,glowSkip:0,glowPixels:new Uint8Array(t*t*4),glowPixelsW:t,glowPixelsH:t},M}function Ca(){var e;if(!M)return;let{gl:t,program:r,buffer:o,frameBitmap:n,dummyTexture:i}=M;try{n?.close(),t.deleteBuffer(o),t.deleteProgram(r),i&&t.deleteTexture(i),(e=t.getExtension("WEBGL_lose_context"))==null||e.loseContext()}catch{}M=null}var yr=0;function Ra(){if(!M)return;let e=performance.now();if(e-yr<ia)return;yr=e;let{gl:t,glCanvas:r}=M,o=r.width,n=r.height;(M.glowPixelsW!==o||M.glowPixelsH!==n)&&(M.glowPixelsW=o,M.glowPixelsH=n,M.glowPixels=new Uint8Array(o*n*4)),t.readPixels(0,0,o,n,t.RGBA,t.UNSIGNED_BYTE,M.glowPixels)}var pt={bx:0,by:0};function hn(e,t,r){if(!M)return pt.bx=0,pt.by=0,pt;let{glCanvas:o}=M,n=o.width,i=o.height,a=e.dpr,l=e.cssWidth*a,s=e.cssHeight*a,c=uo*a,d=ho*a,u=l*(n/c)/e.shaderScale,h=s*(i/d)/e.shaderScale;u>n&&(u=n),h>i&&(h=i);let f=(n-u)/2,g=(i-h)/2,p=f+t/e.cssWidth*u,y=g+r/e.cssHeight*h;return pt.bx=Math.round(p),pt.by=Math.round(i-1-y),pt}var Te={r:0,g:0,b:0,lum:0,count:0};function go(e,t,r,o,n,i){let a=Math.max(1,i|0),l=Math.max(0,o-a),s=Math.min(t,o+a+1),c=Math.max(0,n-a),d=Math.min(r,n+a+1);Te.r=0,Te.g=0,Te.b=0,Te.lum=0,Te.count=0;for(let u=c;u<d;u++){let h=u*t;for(let f=l;f<s;f++){let g=(h+f)*4;Te.r+=e[g],Te.g+=e[g+1],Te.b+=e[g+2],Te.lum+=(.2126*e[g]+.7152*e[g+1]+.0722*e[g+2])/255,Te.count++}}return Te}var de={r:255,g:255,b:255};function Dn(e,t,r,o){if(!M)return 0;let n=hn(e,t,r),i=go(M.glowPixels,M.glowPixelsW,M.glowPixelsH,n.bx,n.by,o);return i.count>0?i.lum/i.count:0}function xo(e,t,r,o){if(!M)return de.r=255,de.g=255,de.b=255,de;let n=hn(e,t,r),i=go(M.glowPixels,M.glowPixelsW,M.glowPixelsH,n.bx,n.by,o);return i.count===0?(de.r=255,de.g=255,de.b=255,de):(de.r=i.r/i.count,de.g=i.g/i.count,de.b=i.b/i.count,de)}function Ea(e,t,r,o){if(!M)return de.r=255,de.g=255,de.b=255,de;let n=hn(e,t,r),{glowPixels:i,glowPixelsW:a,glowPixelsH:l}=M,s=Math.max(1,o|0),c=Math.max(0,n.bx-s),d=Math.min(a,n.bx+s+1),u=Math.max(0,n.by-s),h=Math.min(l,n.by+s+1),f=-1;de.r=255,de.g=255,de.b=255;for(let g=u;g<h;g++){let p=g*a;for(let y=c;y<d;y++){let w=(p+y)*4,x=i[w],m=i[w+1],S=i[w+2],b=Math.max(x,m,S),A=Math.min(x,m,S),P=(b>0?(b-A)/b:0)*(.35+.65*(b/255));P>f&&(f=P,de.r=x,de.g=m,de.b=S)}}return de}var ke={r:255,g:255,b:255,lum:0};function Ta(e,t,r,o){if(ke.r=255,ke.g=255,ke.b=255,ke.lum=0,!M)return ke;let n=hn(e,t,r),{glowPixels:i,glowPixelsW:a,glowPixelsH:l}=M,s=Math.max(1,o|0),c=Math.max(0,n.bx-s),d=Math.min(a,n.bx+s+1),u=Math.max(0,n.by-s),h=Math.min(l,n.by+s+1);for(let f=u;f<h;f++){let g=f*a;for(let p=c;p<d;p++){let y=(g+p)*4,w=(.2126*i[y]+.7152*i[y+1]+.0722*i[y+2])/255;w>ke.lum&&(ke.lum=w,ke.r=i[y],ke.g=i[y+1],ke.b=i[y+2])}}return ke}var En=14,Mr=1.5,Tn={x:0,y:0};function Ct(e=512){return{xy:new Float32Array(e*2),n:0}}function Rt(e,t,r,o,n,i,a=Ct()){n=Math.max(0,Math.min(n,Math.min(r,o)/2));let l=4*(En+1)+Math.ceil(2*(r+o)/Mr)+8;a.xy.length<l*2&&(a.xy=new Float32Array(l*2));let s=a.xy,c=0,d=(f,g)=>{i?(i(f,g,Tn),s[c*2]=Tn.x,s[c*2+1]=Tn.y):(s[c*2]=f,s[c*2+1]=g),c++},u=(f,g,p,y)=>{let w=Math.hypot(p-f,y-g),x=Math.max(1,Math.ceil(w/Mr));for(let m=0;m<x;m++){let S=m/x;d(f+(p-f)*S,g+(y-g)*S)}},h=(f,g,p,y)=>{for(let w=0;w<=En;w++){let x=p+(y-p)*(w/En);d(f+n*Math.cos(x),g+n*Math.sin(x))}};return u(e+n,t,e+r-n,t),h(e+r-n,t+n,-Math.PI/2,0),u(e+r,t+n,e+r,t+o-n),h(e+r-n,t+o-n,0,Math.PI/2),u(e+r-n,t+o,e+n,t+o),h(e+n,t+o-n,Math.PI/2,Math.PI),u(e,t+o-n,e,t+n),h(e+n,t+n,Math.PI,1.5*Math.PI),a.n=c,a}_a(()=>{M&&M.instances.size>0&&M.pausedAtMs===null&&qt()});typeof document<"u"&&document.addEventListener("visibilitychange",()=>{!M||M.pausedAtMs!==null||M.contextLost||(document.hidden?yo():M.instances.size>0&&qt())});function ka(e){let t=po(),r=e.hostCanvas.getContext("2d",{alpha:!0});if(!r)throw new Error("metal-fx: canvas 2D context unavailable");let o=e.scale??1,n={canvas:e.hostCanvas,ctx:r,cssWidth:e.cssWidth,cssHeight:e.cssHeight,cornerRadius:e.cornerRadius,kind:e.kind,ringCssPx:e.ringCssPx??(e.kind==="circle"?2:1)*o,shaderScale:e.shaderScale??(e.kind==="circle"?fo:mo)*o,opacityMul:e.opacityMul??1,glowGain:e.glowGain??1,visible:!0,paused:e.paused??!1,everCopied:!1,frozen:null,dpr:typeof window<"u"&&window.devicePixelRatio||1,scale:o,onAfterFrame:e.onAfterFrame,onComposite:e.onComposite,onFirstCopy:e.onFirstCopy,mask:e.mask??null,deform:null,deformLayers:null,overscan:0,cursorLight:null,glowFast:!1,rawCanvas:null,wantRaw:!1,ringCanvas:null,wantRing:!1};return mn(n),t.instances.add(n),t.rafId===0&&t.pausedAtMs===null&&qt(),n}function Oa(e){if(!M)return;M.instances.delete(e);let t=M.glowQueue.indexOf(e);t!==-1&&M.glowQueue.splice(t,1),M.instances.size===0&&(yo(),Ca())}function Aa(e){M&&(M.glowQueue.includes(e)||M.glowQueue.push(e))}function Fa(e){if(!M)return;let t=M.glowQueue.indexOf(e);t!==-1&&M.glowQueue.splice(t,1)}function gt(e,t){let r=!1;t.mask!==void 0&&(e.mask=t.mask),t.cssWidth!==void 0&&t.cssWidth!==e.cssWidth&&(e.cssWidth=t.cssWidth,r=!0),t.cssHeight!==void 0&&t.cssHeight!==e.cssHeight&&(e.cssHeight=t.cssHeight,r=!0),t.cornerRadius!==void 0&&(e.cornerRadius=t.cornerRadius),t.scale!==void 0&&(e.scale=t.scale),t.kind!==void 0&&t.kind!==e.kind&&(e.kind=t.kind,t.shaderScale===void 0&&(e.shaderScale=(t.kind==="circle"?fo:mo)*e.scale),t.ringCssPx===void 0&&(e.ringCssPx=(t.kind==="circle"?2:1)*e.scale)),t.shaderScale!==void 0&&(e.shaderScale=t.shaderScale),t.ringCssPx!==void 0&&(e.ringCssPx=t.ringCssPx),t.opacityMul!==void 0&&(e.opacityMul=t.opacityMul),t.glowGain!==void 0&&(e.glowGain=t.glowGain),t.paused!==void 0&&t.paused!==e.paused&&(e.paused=t.paused,t.paused?bo(e):e.frozen=null,!t.paused&&M&&M.rafId===0&&M.pausedAtMs===null&&!M.contextLost&&qt()),r&&mn(e)}function Ba(e,t){e.visible=t,t&&M&&M.rafId===0&&M.pausedAtMs===null&&!M.contextLost&&qt()}function _r(e,t,r=null,o=0){let n=vo(e);if(!n)return!1;n.deform=t,n.deformLayers=t?r:null;let i=t?Math.max(0,Math.round(o)):0;return i!==n.overscan&&(n.overscan=i,mn(n)),fn(n),!0}function Ia(e){return(typeof window<"u"&&window.devicePixelRatio||1)===e.dpr?!1:(mn(e),fn(e),!0)}function La(e){let t=vo(e);t&&fn(t)}function vo(e){if(!M)return null;for(let t of M.instances)if(t.canvas===e)return t;return null}var Pa=null;function Na(e,t){let r=po();r.preset=Pa??co[e].modes[t],r.presetDirty=!0}var rt=null;function za(e){rt=e}function kn(e,t){!rt||!M||!e.visible||e.paused||M.glowQueue.includes(e)&&(e.glowFast=!!rt(e,t))}function mn(e){e.dpr=typeof window<"u"&&window.devicePixelRatio||1;let t=e.overscan,r=Math.max(1,Math.round((e.cssWidth+2*t)*e.dpr)),o=Math.max(1,Math.round((e.cssHeight+2*t)*e.dpr));e.canvas.width!==r&&(e.canvas.width=r),e.canvas.height!==o&&(e.canvas.height=o);let n=e.canvas.style;t>0?(n.left=`${-t}px`,n.top=`${-t}px`,n.width=`calc(100% + ${2*t}px)`,n.height=`calc(100% + ${2*t}px)`,n.borderRadius="0"):n.left!==""&&(n.left="",n.top="",n.width="100%",n.height="100%",n.borderRadius="")}function Ua(e){let{ctx:t,dpr:r,canvas:o}=e,n=e.ringCssPx*r,i=o.width,a=o.height,l=Math.max(0,(e.cornerRadius-e.ringCssPx)*r);t.save(),t.globalCompositeOperation="destination-out",t.fillStyle="#000",t.beginPath(),t.roundRect(n,n,i-2*n,a-2*n,l),t.fill(),t.restore()}var Da=Ct();function et(e,t,r,o,n,i,a,l){let{xy:s,n:c}=Rt(t,r,o,n,i,a,Da);e.beginPath();for(let d=0;d<c;d++)d===0?e.moveTo(s[0]*l,s[1]*l):e.lineTo(s[d*2]*l,s[d*2+1]*l);e.closePath()}function bo(e){if(!M)return null;let t=M.frameBitmap??M.glCanvas,r=M.glCanvas.width,o=M.glCanvas.height;if(r<1||o<1)return null;let n=e.frozen;n||(n=document.createElement("canvas"),e.frozen=n),(n.width!==r||n.height!==o)&&(n.width=r,n.height=o);let i=n.getContext("2d");return i?(i.clearRect(0,0,r,o),i.drawImage(t,0,0),n):(e.frozen=null,null)}function fn(e){var t,r;if(!M)return;let o=(e.paused?e.frozen??bo(e):null)??M.frameBitmap??M.glCanvas,n=e.dpr,i=e.canvas.width,a=e.canvas.height;if(i<1||a<1)return;let l=Math.max(1,Math.round(e.cssWidth*n)),s=Math.max(1,Math.round(e.cssHeight*n)),c=e.overscan*n,d=o.width,u=o.height,h=uo*n,f=ho*n,g=l*(d/h)/e.shaderScale,p=s*(u/f)/e.shaderScale;g>d&&(g=d),p>u&&(p=u);let y=Math.max(0,(d-g)/2),w=Math.max(0,(u-p)/2),x=e.opacityMul*M.preset.shaderOpacity,m=e.ctx;m.clearRect(0,0,i,a);let S=e.deform;if(e.mask){if(x<1&&(m.globalAlpha=x),m.drawImage(o,y,w,g,p,0,0,i,a),x<1&&(m.globalAlpha=1),e.wantRaw){let b=e.rawCanvas;b||(b=document.createElement("canvas"),e.rawCanvas=b),(b.width!==i||b.height!==a)&&(b.width=i,b.height=a);let A=b.getContext("2d");A&&(A.clearRect(0,0,i,a),A.drawImage(e.canvas,0,0))}m.save(),m.globalCompositeOperation="destination-in",m.fillStyle="#000",e.mask(m,i,a,n),m.restore(),m.globalCompositeOperation="source-over"}else if(!S)x<1&&(m.globalAlpha=x),m.drawImage(o,y,w,g,p,0,0,i,a),x<1&&(m.globalAlpha=1),Ua(e);else{let b=e.cssWidth,A=e.cssHeight,P=e.cornerRadius,B=e.ringCssPx,L=e.deformLayers;m.save(),m.translate(c,c);let q=l/g,U=s/p,H=Math.min(d,g*(l+2*c)/l),E=Math.min(u,p*(s+2*c)/s),D=Math.max(0,(d-H)/2),V=Math.max(0,(u-E)/2),G=H*q,T=E*U;if(x<1&&(m.globalAlpha=x),m.drawImage(o,D,V,H,E,l/2-G/2,s/2-T/2,G,T),x<1&&(m.globalAlpha=1),m.globalCompositeOperation="destination-in",et(m,0,0,b,A,P,S,n),m.fillStyle="#000",m.fill(),m.globalCompositeOperation="destination-out",et(m,B,B,b-2*B,A-2*B,Math.max(0,P-B),S,n),m.fill(),e.wantRing){let R=e.ringCanvas;R||(R=document.createElement("canvas"),e.ringCanvas=R),(R.width!==i||R.height!==a)&&(R.width=i,R.height=a);let F=R.getContext("2d");F&&(F.setTransform(1,0,0,1,0,0),F.globalCompositeOperation="source-over",F.clearRect(0,0,i,a),F.translate(c,c),x<1&&(F.globalAlpha=x),F.drawImage(o,D,V,H,E,l/2-G/2,s/2-T/2,G,T),F.globalAlpha=1,F.globalCompositeOperation="destination-out",et(F,B,B,b-2*B,A-2*B,Math.max(0,P-B),S,n),F.fillStyle="#000",F.fill(),F.globalCompositeOperation="source-over",F.setTransform(1,0,0,1,0,0))}if(L!=null&&L.hairline){let R=L.hairline;m.globalCompositeOperation="destination-over",et(m,R.inset,R.inset,b-2*R.inset,A-2*R.inset,Math.max(0,P-R.inset),S,n),m.lineWidth=R.width*n,m.strokeStyle=R.color,m.stroke()}if(L!=null&&L.fill&&(m.globalCompositeOperation="destination-over",et(m,0,0,b,A,P,S,n),m.fillStyle=L.fill,m.fill()),L!=null&&L.rim){let R=L.rim;m.globalCompositeOperation="source-over",m.save(),et(m,0,0,b,A,P,S,n),m.clip();let F=R.inset+R.width/2;et(m,F,F,b-2*F,A-2*F,Math.max(0,P-F),S,n),m.lineWidth=R.width*n,m.strokeStyle=R.color,m.stroke(),m.restore()}m.restore(),m.globalCompositeOperation="source-over"}if((t=e.onComposite)==null||t.call(e),e.onFirstCopy){let b=e.onFirstCopy;e.onFirstCopy=void 0,b()}(r=e.onAfterFrame)==null||r.call(e)}function $a(){if(!M)return;let{gl:e,uniforms:t,preset:r,glCanvas:o,dpr:n}=M;t.u_resolution&&e.uniform2f(t.u_resolution,o.width,o.height),t.u_pixelRatio&&e.uniform1f(t.u_pixelRatio,n),t.u_colorBack&&e.uniform4fv(t.u_colorBack,xr(r.colorBack)),t.u_colorTint&&e.uniform4fv(t.u_colorTint,xr(r.colorTint)),t.u_repetition&&e.uniform1f(t.u_repetition,r.repetition),t.u_softness&&e.uniform1f(t.u_softness,r.softness),t.u_shiftRed&&e.uniform1f(t.u_shiftRed,r.shiftRed),t.u_shiftBlue&&e.uniform1f(t.u_shiftBlue,r.shiftBlue),t.u_distortion&&e.uniform1f(t.u_distortion,r.distortion),t.u_contour&&e.uniform1f(t.u_contour,r.contour),t.u_angle&&e.uniform1f(t.u_angle,r.angle),t.u_shape&&e.uniform1f(t.u_shape,r.shape),t.u_isImage&&e.uniform1i(t.u_isImage,0),t.u_imageAspectRatio&&e.uniform1f(t.u_imageAspectRatio,1),t.u_originX&&e.uniform1f(t.u_originX,r.originX),t.u_originY&&e.uniform1f(t.u_originY,r.originY),t.u_worldWidth&&e.uniform1f(t.u_worldWidth,r.worldWidth),t.u_worldHeight&&e.uniform1f(t.u_worldHeight,r.worldHeight),t.u_fit&&e.uniform1f(t.u_fit,r.fit),t.u_scale&&e.uniform1f(t.u_scale,r.scale),t.u_rotation&&e.uniform1f(t.u_rotation,r.rotation),t.u_offsetX&&e.uniform1f(t.u_offsetX,r.offsetX),t.u_offsetY&&e.uniform1f(t.u_offsetY,r.offsetY),M.presetDirty=!1}function Ha(e){if(!M)return;let{gl:t,uniforms:r,preset:o,glCanvas:n}=M,i=(e-M.startMs-M.pausedMs)/1e3*o.speed;t.viewport(0,0,n.width,n.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),M.presetDirty&&$a(),r.u_time&&t.uniform1f(r.u_time,i),t.drawArrays(t.TRIANGLES,0,6),M.frameCount++}var Sr=0;function wo(e){var t;if(!M)return;if(M.contextLost){M.rafId=0;return}let r=!1;for(let o of M.instances)if(o.visible&&(!o.paused||!o.everCopied)){r=!0;break}if(!r){M.rafId=0;return}if(M.rafId=requestAnimationFrame(wo),e-Sr<oa){if(rt)for(let o of M.glowQueue)o.glowFast&&o.visible&&!o.paused&&(o.glowFast=!!rt(o,e));return}Sr=e,Ha(e),Ra(),M.useOffscreen&&((t=M.frameBitmap)==null||t.close(),M.frameBitmap=M.glCanvas.transferToImageBitmap());for(let o of M.instances)o.visible&&(o.paused&&o.everCopied||(fn(o),o.everCopied=!0));if(rt&&M.glowQueue.length>0&&++M.glowSkip%sa===0)for(let o of M.glowQueue)o.visible&&!o.paused&&(o.glowFast=!!rt(o,e))}function qt(){!M||M.rafId!==0||(M.rafId=requestAnimationFrame(wo))}function yo(){M&&(M.rafId!==0&&cancelAnimationFrame(M.rafId),M.rafId=0)}var $n={linear:e=>e,smoothstep:e=>e*e*(3-2*e)};function Ft(e,t,r,o=$n.linear){return{from:e,to:t,dur:r,ease:o,startMs:-1,val:e,done:!1}}function Bt(e,t){e.startMs=t,e.val=e.from,e.done=!1}function Cr(e,t){if(e.done||e.startMs<0)return e.val;let r=Math.min(1,(t-e.startMs)/e.dur);return e.val=e.from+(e.to-e.from)*e.ease(r),r>=1&&(e.done=!0),e.val}var Va=Object.freeze({haloOpMul:2,extraIntensity:3.51,peakOp:.85,baseOp:.34,inset:1.5,extraOutward:1,wanderRange:15,wanderLerp:.0075,fadeRate:.00875,lumLo:.08,lumHi:.32,minDwellMs:1500,relocFadeMs:300,relocFadeOutMs:450,pointGain:2.5,haloHalfLen:7.8,extraHalfLen:9.13952/3,haloStrokeXl:26.4,haloStrokeLg:15.6,haloStrokeMd:7.2,haloStrokeSm:3,haloBlurXl:8.4,haloBlurLg:4.8,haloBlurMd:2.1,haloBlurSm:.9,haloOpXl:.385,haloOpLg:.595,haloOpMd:.7,haloOpSm:.7,extraStrokeOuter:4/3,extraStrokeCore:2/3,extraBlurOuter:2/3,extraBlurCore:1.35/3,extraFadeR:13/3,extraOpOuter:.85}),I={...Va},Rr=new Set;function Wa(e){return Rr.add(e),()=>{Rr.delete(e)}}var Ga=Object.freeze({enabled:!0,reach:56,fadeMs:200,cursor:!0,cursorDistance:186,cursorStrength:3.35,cursorDiffuse:1.4,cursorFalloff:37,cursorDepth:.4,cursorEdge:0,cursorReach:11.5,cursorBlur:.5,cursorZoom:3,spill:!1,spillRadius:48,spillStrength:.55,spillOffset:.35,spillLumGain:.7,spillSaturation:1.3,spillInside:.5,spillBlur:0,catchLight:!1,catchFollow:.25,catchGain:1}),Lt={...Ga};var _t=null,sn=null,Er=0;function qa(){let e=window.devicePixelRatio||1;return Er>0?Er/e:1}function Mo(e,t){if(!Re||!_t)return;let r=qa(),o=(e-_t.hotX*r).toFixed(2),n=(t-_t.hotY*r).toFixed(2);Re.style.transform=r===1?`translate3d(${o}px,${n}px,0)`:`translate3d(${o}px,${n}px,0) scale(${r.toFixed(4)})`}var _o=!1,So=0,en=0,tn=null,nn={x:0,y:0},rn=null,Tr=0;function Xa(e,t,r,o,n){if(rn&&Tr===r&&rn.length===o*n)return rn;let i=document.createElement("canvas");i.width=o,i.height=n;let a=i.getContext("2d",{willReadFrequently:!0});if(!a)return null;a.scale(r,r),a.drawImage(e,0,0,t.width,t.height);let l=a.getImageData(0,0,o,n).data,s=new Uint8ClampedArray(o*n);for(let c=0,d=3;c<s.length;c++,d+=4)s[c]=l[d]>=128?255:0;return rn=s,Tr=r,s}function kr(e,t,r,o){let n=e.getImageData(0,0,t,r),i=n.data;for(let a=0,l=0,s=3;a<r;a++)for(let c=0;c<t;c++,l++,s+=4){let d=i[s];if(d===0)continue;let u=o(c,a,l);i[s]=u>=1?d:u<=0?0:d*u}e.putImageData(n,0,0)}function Ya(e,t){if(!tn)return 0;let r=-1/0;for(let o=0;o<tn.length;o+=2){let n=tn[o]*e+tn[o+1]*t;n>r&&(r=n)}return r===-1/0?0:r}var zt=0,Et=!1,ot=0,Hn=0,Ae=Number.NaN,Ye=Number.NaN,$t=0,Ht=0,tt=0,nt=0,ue=null,K={d:0,nx:0,ny:0,k:1,left:0,top:0},On={x:0,y:0},Pe={r:255,g:255,b:255},Ue=null,Vn="",Wn=-1,Gn=-1,Vt=!1;function ja(){zt++,Ja()}function Qa(){zt=Math.max(0,zt-1),zt===0&&Ka()}var Pt=e=>typeof window.matchMedia=="function"&&window.matchMedia(e).matches;function Or(){if(_o||performance.now()<So||!_t||!sn||Pt("(prefers-reduced-motion: reduce)")||Pt("(forced-colors: active)")||!Pt("(pointer: fine)")||!Pt("(hover: hover)"))return!1;let e=window.visualViewport;return!(e&&Math.abs(e.scale-1)>.001)}function Ja(){Et||zt===0||typeof document>"u"||Pt("(pointer: fine)")&&(Et=!0,document.addEventListener("pointermove",Co,{passive:!0}),document.addEventListener("pointerleave",je),document.addEventListener("pointercancel",je),document.addEventListener("keydown",Ro,{passive:!0}),document.addEventListener("visibilitychange",je),window.addEventListener("blur",je))}function Ka(){Et&&(Et=!1,document.removeEventListener("pointermove",Co),document.removeEventListener("pointerleave",je),document.removeEventListener("pointercancel",je),document.removeEventListener("keydown",Ro),document.removeEventListener("visibilitychange",je),window.removeEventListener("blur",je),ot!==0&&(cancelAnimationFrame(ot),ot=0),ue&&(ue.cursorLight=null,ue=null),tt=0,nt=0,Ue&&(Ue.remove(),Ue=null,Vn="",Wn=-1,Gn=-1,Vt=!1),it(),Re&&(Re.remove(),Re=null))}var qn=!0,nr=!1;function Co(e){qn=e.pointerType==="mouse"||e.pointerType==="",nr=!1,Ae=$t=e.clientX,Ye=Ht=e.clientY,Wt&&Re&&(qn&&To(Ae,Ye)?Mo(Ae,Ye):it()),Eo()}function Ro(){nr=!0,it()}function je(){Ae=Ye=Number.NaN,Eo()}function Eo(){!Et||ot!==0||(Hn=performance.now(),ot=requestAnimationFrame(ko))}function Za(e,t,r,o,n,i,a){let l=i==="circle"?Math.min(r,o)/2:Math.max(0,Math.min(n,Math.min(r,o)/2)),s=r/2,c=o/2,d=Math.max(0,r/2-l),u=Math.max(0,o/2-l),h=Math.max(-d,Math.min(d,e-s)),f=Math.max(-u,Math.min(u,t-c)),g=e-s-h,p=t-c-f,y=Math.hypot(g,p);if(y>1e-6)return a.x=s+h+g/y*l,a.y=c+f+p/y*l,y-l;let w=e,x=r-e,m=t,S=o-t,b=Math.min(w,x,m,S);return b===w?(a.x=0,a.y=t):b===x?(a.x=r,a.y=t):b===m?(a.x=e,a.y=0):(a.x=e,a.y=o),-b}var Re=null,qe=null,Xn=null,ve=null,Nt=null,Ar=!1,Fr=0,Br=0,Ir=0,Wt=!1,Mt=!1,Yn="",ze=null,Ut="",ei=/^(INPUT|TEXTAREA|SELECT)$/,jn=new WeakMap,Lr=0,Qn=null;function ti(e){let t=e;for(;t&&t!==document.body;){if(ei.test(t.tagName)||t.isContentEditable)return!0;t=t.parentElement}return!1}function ni(){if(Re)return!0;let e=document.createElement("div");e.className="metal-fx-cursor",e.setAttribute("aria-hidden","true"),e.style.cssText="position:fixed;left:0;top:0;pointer-events:none;z-index:2147483001;will-change:transform;transform-origin:0 0;display:none";let t=document.createElement("canvas");t.style.display="block",e.appendChild(t),document.body.appendChild(e);let r=t.getContext("2d"),o=document.createElement("canvas"),n=o.getContext("2d");return!r||!n?(e.remove(),!1):(Re=e,qe=t,Xn=r,ve=o,Nt=n,!0)}function To(e,t,r=!1){let o=performance.now();if(!r&&Mt&&o-Lr<12)return!0;Lr=o;let n=document.elementFromPoint(e,t);if(!n)return Jn(),!1;if(n===Qn&&Mt)return!0;Qn=n;let i=jn.get(n);if(i===void 0){if(i=!ti(n),i){let a=getComputedStyle(n).cursor;i=a==="auto"||a==="default"||a==="none"}jn.set(n,i)}if(!i)return Jn(),!1;if(!Mt){let a=document.documentElement;Yn=a.style.cursor,a.style.cursor="none",Mt=!0}return n!==ze&&(ze&&(ze.style.cursor=Ut,ze=null,Ut=""),getComputedStyle(n).cursor!=="none"&&(ze=n,Ut=n.style.cursor,n.style.cursor="none")),!0}function Jn(){ze&&(ze.isConnected&&(ze.style.cursor=Ut),ze=null,Ut=""),Mt&&(document.documentElement.style.cursor=Yn,Mt=!1,Yn=""),Qn=null,jn=new WeakMap}function it(){Jn(),Re&&Wt&&(Re.style.display="none",Wt=!1)}function ri(e,t,r){if(!Xn||!Nt||!qe||!ve||!Re||!_t||!sn)return;let o=_t,n=Math.min(3,window.devicePixelRatio||1);if((n!==Fr||o.width!==Br||o.height!==Ir)&&(Fr=n,Br=o.width,Ir=o.height,qe.width=ve.width=Math.ceil(o.width*n),qe.height=ve.height=Math.ceil(o.height*n),qe.style.width=`${o.width}px`,qe.style.height=`${o.height}px`),!Ar&&(Nt=ve.getContext("2d",{willReadFrequently:!0}),Ar=!0,!Nt))return;let i=Xn,a=Nt,l=o.width,s=o.height;i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,qe.width,qe.height),i.scale(n,n),i.drawImage(sn,0,0,l,s);let c=K.left+K.nx*K.k,d=K.top+K.ny*K.k,u=$t-o.hotX+nn.x,h=Ht-o.hotY+nn.y,f=c-u,g=d-h,p=Math.hypot(f,g),y=p>.01?f/p:1,w=p>.01?g/p:0,x=Ya(y,w)+t.cursorEdge,m=Math.max(0,p-x),S=Math.max(1,t.cursorFalloff),b=1/(1+m/S*(m/S)),A=e.cssWidth/2,P=e.cssHeight/2,B=A-K.nx,L=P-K.ny,q=Math.hypot(B,L)||1,U=e.mask?0:e.ringCssPx*.5+1,H=K.nx+B/q*U,E=K.ny+L/q*U,D=Ta(e,H,E,4),V=D.lum,G=D.r,T=D.g,R=D.b,F=t.cursorStrength*b*r,te=t.cursorDiffuse*b*(.5+.5*Math.min(1,V/.5))*r;if(p>.01&&F+te>.005){let ee=f/p,ne=g/p,$=Math.atan2(ne,ee),v=Math.max(.1,Math.min(1,t.cursorDepth)),_=nn.x+x*ee,C=nn.y+x*ne,k=Math.max(1,t.cursorReach);if(a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,ve.width,ve.height),a.scale(n,n),F>.005){a.save(),a.filter=t.cursorBlur>0?`blur(${t.cursorBlur}px)`:"none";let X=Math.max(1,t.cursorZoom);a.translate(_,C),a.rotate($),a.scale(-1,1),a.translate((p-x)*v,0),a.rotate(-$),a.scale(X,X);let ie=e.overscan,ae=K.k,me=Math.max(1,Math.ceil(F));a.globalAlpha=Math.min(1,F/me),a.globalCompositeOperation="lighter";let he=e.mask&&e.rawCanvas?e.rawCanvas:e.canvas;for(let Y=0;Y<me;Y++)a.drawImage(he,-(K.nx+ie)*ae,-(K.ny+ie)*ae,(e.cssWidth+2*ie)*ae,(e.cssHeight+2*ie)*ae);a.restore();let se=1/n,z=1/k;kr(a,ve.width,ve.height,(Y,Q)=>{let ce=-(((Y+.5)*se-_)*ee+((Q+.5)*se-C)*ne);return ce<=0?1:1-ce*z})}if(te>.005){let X=Math.max(G,T,R)||1,ie=Math.round(G*255/X),ae=Math.round(T*255/X),me=Math.round(R*255/X),he=k*1.2,se=a.createLinearGradient(_+.5*ee,C+.5*ne,_-he*ee,C-he*ne),z=Math.min(1,te);se.addColorStop(0,`rgba(${ie},${ae},${me},${z.toFixed(3)})`),se.addColorStop(.45,`rgba(${ie},${ae},${me},${(z*.4).toFixed(3)})`),se.addColorStop(1,`rgba(${ie},${ae},${me},0)`),a.globalCompositeOperation="lighter",a.fillStyle=se,a.fillRect(0,0,l,s),a.globalCompositeOperation="source-over"}let j=Xa(sn,o,n,ve.width,ve.height);j&&kr(a,ve.width,ve.height,(X,ie,ae)=>j[ae]===0?0:1),i.globalCompositeOperation="lighter",i.drawImage(ve,0,0,l,s),i.globalCompositeOperation="source-over"}Mo($t,Ht),Wt||(Re.style.display="",Wt=!0)}function oi(){if(Ue)return Ue;let e=document.createElement("div");return e.className="metal-fx-cursor-spill",e.setAttribute("aria-hidden","true"),e.style.cssText="position:fixed;left:0;top:0;pointer-events:none;z-index:2147483000;border-radius:50%;mix-blend-mode:plus-lighter;will-change:transform,opacity;opacity:0;display:none",document.body.appendChild(e),Ue=e,e}function Kn(){!Ue||!Vt||(Ue.style.display="none",Ue.style.opacity="0",Vt=!1)}function ko(e){if(ot=0,!Et)return;let t=performance.now();try{ai(e)}catch(r){_o=!0,it(),Kn(),ue&&(ue.cursorLight=null,ue=null),typeof console<"u"&&console.warn("metal-fx: cursor light disabled after error",r);return}performance.now()-t>6?++en>=20&&(en=0,So=performance.now()+5e3,it()):en>0&&en--}function ai(e){let t=Lt,r=Math.min(.05,Math.max(.001,(e-Hn)/1e3));Hn=e;let o=null,n=0,i=0;if(t.enabled&&M&&!Number.isNaN(Ae)){let l=Number.POSITIVE_INFINITY,s=Math.max(1,t.reach),c=t.cursor&&Or()?Math.max(1,t.cursorDistance):0,d=Math.max(s,c);for(let u of M.instances){if(!u.visible||!u.canvas.isConnected)continue;let h=u.canvas.getBoundingClientRect();if(h.width<=0)continue;let f=u.overscan,g=h.width/(u.cssWidth+2*f),p=h.left+f*g,y=h.top+f*g,w=d*g;if(Ae<p-w||Ae>p+u.cssWidth*g+w||Ye<y-w||Ye>y+u.cssHeight*g+w)continue;let x=(Ae-p)/g,m=(Ye-y)/g,S=Za(x,m,u.cssWidth,u.cssHeight,u.cornerRadius,u.kind,On),b=Math.abs(S);b<=d&&b<l&&(l=b,o=u,K.d=S,K.nx=On.x,K.ny=On.y,K.k=g,K.left=p,K.top=y)}if(o){if(l<=s){let u=1-l/s;n=u*u*(3-2*u)}l<=c&&(i=Math.min(1,(1-l/c)*3)),o.mask&&(K.nx=o.cssWidth/2,K.ny=o.cssHeight/2,o.wantRaw=!0)}}let a=1-Math.exp(-(r*1e3)/(Math.max(1,t.fadeMs)/3));if(tt+=(n-tt)*a,nt+=(i-nt)*a,o&&o!==ue&&(ue&&(ue.cursorLight=null,kn(ue,e)),ue=o),!o&&tt<.002&&nt<.002){tt=0,nt=0,ue&&(ue.cursorLight=null,kn(ue,e),ue=null),Kn(),it();return}if(ue){if(t.catchLight){let l=ue.cursorLight??(ue.cursorLight={x:0,y:0,w:0});l.x=K.nx,l.y=K.ny,l.w=tt}else ue.cursorLight&&(ue.cursorLight=null);if(kn(ue,e),t.cursor&&nt>.002&&qn&&!nr&&!Number.isNaN(Ae)&&Or()&&ni()&&To(Ae,Ye)?ri(ue,t,nt):it(),t.spill){let l=oi(),s=xo(ue,K.nx,K.ny,2),c=Dn(ue,K.nx,K.ny,3),d=Math.max(s.r,s.g,s.b)||1,u=so(s.r*255/d,s.g*255/d,s.b*255/d),[h,f,g]=lo(u[0],Math.min(1,u[1]*t.spillSaturation),1);Pe.r+=(h-Pe.r)*.15,Pe.g+=(f-Pe.g)*.15,Pe.b+=(g-Pe.b)*.15;let p=Math.round(Pe.r/6)*6,y=Math.round(Pe.g/6)*6,w=Math.round(Pe.b/6)*6,x=`radial-gradient(closest-side, rgba(${p},${y},${w},1) 0%, rgba(${p},${y},${w},0.35) 45%, rgba(${p},${y},${w},0) 100%)`;x!==Vn&&(Vn=x,l.style.background=x);let m=Math.max(1,t.spillRadius*K.k);m!==Wn&&(Wn=m,l.style.width=`${(2*m).toFixed(1)}px`,l.style.height=`${(2*m).toFixed(1)}px`),t.spillBlur!==Gn&&(Gn=t.spillBlur,l.style.filter=t.spillBlur>0?`blur(${t.spillBlur}px)`:"");let S=K.left+K.nx*K.k,b=K.top+K.ny*K.k,A=$t+(S-$t)*t.spillOffset,P=Ht+(b-Ht)*t.spillOffset;l.style.transform=`translate3d(${(A-m).toFixed(2)}px,${(P-m).toFixed(2)}px,0)`;let B=Math.min(1,Math.max(0,c/.3)),L=1-t.spillLumGain+t.spillLumGain*B,q=K.d<0?t.spillInside:1,U=Math.max(0,Math.min(1,t.spillStrength*tt*L*q));Vt||(l.style.display="",Vt=!0),l.style.opacity=U.toFixed(3)}else Kn();ot=requestAnimationFrame(ko)}}var cn=new Map;function ii(e,t){let r=Math.sqrt(12*e*e/t+1),o=Math.floor(r);o%2===0&&o--;let n=o+2,i=(12*e*e-t*o*o-4*t*o-3*t)/(-4*o-4),a=Math.round(i),l=[];for(let s=0;s<t;s++)l.push(s<a?o:n);return l}function si(e,t,r,o,n){let i=1/(n+n+1);for(let a=0;a<o;a++){let l=a*r,s=0;for(let c=-n;c<=n;c++)s+=e[l+Math.min(r-1,Math.max(0,c))];for(let c=0;c<r;c++){t[l+c]=s*i;let d=l+Math.max(0,c-n),u=l+Math.min(r-1,c+n+1);s+=e[u]-e[d]}}}function li(e,t,r,o,n){let i=1/(n+n+1);for(let a=0;a<r;a++){let l=0;for(let s=-n;s<=n;s++)l+=e[Math.min(o-1,Math.max(0,s))*r+a];for(let s=0;s<o;s++){t[s*r+a]=l*i;let c=Math.max(0,s-n)*r+a,d=Math.min(o-1,s+n+1)*r+a;l+=e[d]-e[c]}}}function pn(e,t,r,o){if(o<=.05)return e;let n=new Float32Array(e.length),i=e;for(let a of ii(o,3)){let l=(a-1)/2;si(i,n,t,r,l),li(n,i,t,r,l)}return i}function ci(e,t,r,o,n,i,a){let l=document.createElement("canvas");l.width=r,l.height=o;let s=l.getContext("2d",{willReadFrequently:!0}),c=new Float32Array(r*o);if(!s)return c;s.scale(n,n),s.strokeStyle="#fff",s.lineCap="round",s.lineJoin="round",s.lineWidth=t,s.beginPath(),s.moveTo(i-e,a),s.lineTo(i+e,a),s.stroke();let d=s.getImageData(0,0,r,o).data;for(let u=0,h=3;u<c.length;u++,h+=4)c[u]=d[h]/255;return c}function Oo(e,t,r,o,n){let i=0;for(let p of e)i=Math.max(i,(p.stroke/2+3*p.blur)*r);let a=Math.ceil(i)+1,l=2*t+2*a,s=2*a,c=Math.ceil(l*o),d=Math.ceil(s*o),u=new Float32Array(c*d);for(let p of e){let y=ci(t,p.stroke*r,c,d,o,a,a);y=pn(y,c,d,p.blur*r*o);let w=p.opacity;for(let x=0;x<u.length;x++){let m=y[x]*w;u[x]=u[x]+m*(1-u[x])}}if(n>0){let p=a*o,y=a*o,w=n*r*o;for(let x=0;x<d;x++)for(let m=0;m<c;m++){let S=Math.hypot(m+.5-p,x+.5-y)/w,b;S<=.3?b=1:S<=.65?b=1-(S-.3)/.35*.75:S<1?b=.25*(1-(S-.65)/.35):b=0,u[x*c+m]*=b}}let h=document.createElement("canvas");h.width=c,h.height=d;let f=h.getContext("2d"),g=new Uint8ClampedArray(c*d);for(let p=0;p<u.length;p++)g[p]=Math.round(Math.min(1,u[p])*255);if(f){let p=f.createImageData(c,d),y=p.data;for(let w=0,x=0;w<u.length;w++,x+=4)y[x]=255,y[x+1]=255,y[x+2]=255,y[x+3]=g[w];f.putImageData(p,0,0)}return{canvas:h,alpha:g,w:l,h:s,ax:a,ay:a}}function Ao(){return[I.haloStrokeXl,I.haloStrokeLg,I.haloStrokeMd,I.haloStrokeSm,I.haloBlurXl,I.haloBlurLg,I.haloBlurMd,I.haloBlurSm,I.haloOpXl,I.haloOpLg,I.haloOpMd,I.haloOpSm,I.extraStrokeOuter,I.extraStrokeCore,I.extraBlurOuter,I.extraBlurCore,I.extraFadeR,I.extraOpOuter].join(",")}function ui(e,t,r){let o=`h|${e.toFixed(2)}|${t}|${r}|${Ao()}`,n=cn.get(o);return n||(n=Oo([{stroke:I.haloStrokeXl,blur:I.haloBlurXl,opacity:I.haloOpXl},{stroke:I.haloStrokeLg,blur:I.haloBlurLg,opacity:I.haloOpLg},{stroke:I.haloStrokeMd,blur:I.haloBlurMd,opacity:I.haloOpMd},{stroke:I.haloStrokeSm,blur:I.haloBlurSm,opacity:I.haloOpSm}],e,t,r,0),cn.set(o,n)),n}function di(e,t,r){let o=`e|${e.toFixed(2)}|${t}|${r}|${Ao()}`,n=cn.get(o);return n||(n=Oo([{stroke:I.extraStrokeOuter,blur:I.extraBlurOuter,opacity:I.extraOpOuter},{stroke:I.extraStrokeCore,blur:I.extraBlurCore,opacity:1}],e,t,r,I.extraFadeR),cn.set(o,n)),n}function Pr(e,t,r,o,n){var i;let a=t<<16|r<<8|o;if(n.canvas&&n.tint===a&&n.src===e)return n.canvas;let l=n.canvas,s=n.img;(!l||!s||n.src!==e)&&(l=document.createElement("canvas"),l.width=e.canvas.width,l.height=e.canvas.height,s=((i=l.getContext("2d"))==null?void 0:i.createImageData(l.width,l.height))??null);let c=l.getContext("2d");if(c&&s){let d=s.data,u=e.alpha;for(let h=0,f=0;h<u.length;h++,f+=4)d[f]=t,d[f+1]=r,d[f+2]=o,d[f+3]=u[h];c.putImageData(s,0,0)}return n.canvas=l,n.img=s,n.tint=a,n.src=e,l}function rr(e,t,r){let o=Math.max(0,Math.min(r,Math.min(e,t)/2));return 2*Math.max(0,e-2*o)+2*Math.max(0,t-2*o)+2*Math.PI*o}function un(e,t,r,o){return o==="circle"?2*Math.PI*Math.max(0,Math.min(r,Math.min(e,t)/2)):rr(e,t,r)}function Gt(e,t,r,o,n,i,a,l){let s=l||{x:0,y:0},c=Math.max(0,Math.min(o,Math.min(t,r)/2));if(a==="circle"){let w=2*Math.PI*c;if(w<=1e-4)return s.x=t*.5,s.y=r*.5,s;e=(e%w+w)%w;let x=-Math.PI/2+e/w*Math.PI*2,m=Math.max(0,c-n+i);return s.x=t*.5+m*Math.cos(x),s.y=r*.5+m*Math.sin(x),s}let d=Math.max(0,t-2*c),u=Math.max(0,r-2*c),h=Math.PI*c/2,f=2*(d+u)+4*h;e=(e%f+f)%f;let g=Math.max(0,c-n+i),p=e;if(p<d)return s.x=c+p,s.y=n-i,s;if(p-=d,p<h){let w=-Math.PI/2+(h>0?p/h:0)*(Math.PI/2);return s.x=t-c+g*Math.cos(w),s.y=c+g*Math.sin(w),s}if(p-=h,p<u)return s.x=t-n+i,s.y=c+p,s;if(p-=u,p<h){let w=(h>0?p/h:0)*(Math.PI/2);return s.x=t-c+g*Math.cos(w),s.y=r-c+g*Math.sin(w),s}if(p-=h,p<d)return s.x=t-c-p,s.y=r-n+i,s;if(p-=d,p<h){let w=Math.PI/2+(h>0?p/h:0)*(Math.PI/2);return s.x=c+g*Math.cos(w),s.y=r-c+g*Math.sin(w),s}if(p-=h,p<u)return s.x=n-i,s.y=r-c-p,s;p-=u;let y=Math.PI+(h>0?p/h:0)*(Math.PI/2);return s.x=c+g*Math.cos(y),s.y=c+g*Math.sin(y),s}function hi(e,t,r,o,n,i){let a=Math.max(0,Math.min(n,Math.min(r,o)/2));if(i==="circle"){let b=2*Math.PI*a;return b<=1e-4?0:((Math.atan2(t-o/2,e-r/2)+Math.PI/2)/(2*Math.PI)*b%b+b)%b}let l=Math.max(0,r-2*a),s=Math.max(0,o-2*a),c=Math.PI*a/2,d=Math.PI/2,u=l,h=u+c,f=h+s,g=f+c,p=g+l,y=p+c,w=y+s,x=e>=a&&e<=r-a,m=t>=a&&t<=o-a;if(x&&m){let b=e,A=r-e,P=t,B=o-t,L=Math.min(b,A,P,B);return L===P?e-a:L===A?h+(t-a):L===B?g+(r-a-e):y+(o-a-t)}if(x)return t<o/2?e-a:g+(r-a-e);if(m)return e>r/2?h+(t-a):y+(o-a-t);if(e>r/2&&t<o/2){let b=Math.atan2(t-a,e-(r-a));return u+(b+d)/d*c}if(e>r/2){let b=Math.atan2(t-(o-a),e-(r-a));return f+b/d*c}if(t>o/2){let b=Math.atan2(t-(o-a),e-a);return p+(b-d)/d*c}let S=Math.atan2(t-a,e-a);return w+(S+Math.PI)/d*c}var An={x:0,y:0},Fn={x:0,y:0};function mi(e,t,r,o,n,i){return Gt(e-.1,t,r,o,n,0,i,An),Gt(e+.1,t,r,o,n,0,i,Fn),Math.atan2(Fn.y-An.y,Fn.x-An.x)}function Nr(e,t,r){if(e===t)return r<e?0:1;let o=Math.max(0,Math.min(1,(r-e)/(t-e)));return o*o*(3-2*o)}function fi(e){if(e.samplePoints&&e.samplePoints.length>0)return e.samplePoints.map((n,i)=>({x:n.x,y:n.y,arc:i}));let t=un(e.width,e.height,e.cornerRadius,e.kind),r=I.inset*(e.scale??1),o=[];for(let n=0;n<vr;n++){let i=n/vr*t,a=Gt(i,e.width,e.height,e.cornerRadius,r,0,e.kind);o.push({x:a.x,y:a.y,arc:i})}return o}var pi=.05,gi=120*(1e3/15),zr=1e3/15,Ur=2e3,Bn=400,xi=2.625,vi=1.008,bi=.31,Fo=140,Bo=40,Io=20,wi=34,on=.25,yi=.01,Dr=.004,Mi=.5,_i=3.5,Ce={x:0,y:0};function $r(e,t){let{width:r,height:o}=t,n=t.scale??1,i=Math.min(3,typeof window<"u"&&window.devicePixelRatio||1),a=un(r,o,t.cornerRadius,t.kind)/rr(Fo,Bo,Io),l=Math.max(1,I.haloHalfLen*a),s=Math.max(.6,I.extraHalfLen*a),c=ui(l,n,i),d=di(s,n,i),u=Math.ceil(Math.max(c.ay,d.ay)+I.extraOutward*a*n+2),h=document.createElement("div");h.className="metal-fx-glow-svg",h.setAttribute("aria-hidden","true");let f=document.createElement("div");f.className="metal-fx-glow-env",f.style.cssText="position:absolute;inset:0;pointer-events:none;opacity:0";let g=document.createElement("canvas");g.className="metal-fx-glow-canvas";let p=r+2*u,y=o+2*u;g.width=Math.ceil(p*i),g.height=Math.ceil(y*i),g.style.cssText=`position:absolute;left:${-u}px;top:${-u}px;width:${p}px;height:${y}px;pointer-events:none`,f.appendChild(g),h.appendChild(f),e.appendChild(h);let w=g.getContext("2d",{willReadFrequently:!!t.maskDataUrl});if(!w)throw new Error("metal-fx: glow canvas 2D context unavailable");let x={wrap:h,env:f,canvas:g,ctx:w,surroundPath:null,bandPath:null,maskAlpha:null,maskReady:!1,margin:u,dpr:i,halo:c,extra:d,haloTint:{canvas:null,img:null,tint:-1,src:null},extraTint:{canvas:null,img:null,tint:-1,src:null},mO:Ct(),mI:Ct(),maskSum:Number.NaN,maskDeformed:!1,deform:null,width:r,height:o,cornerRadius:t.cornerRadius,kind:t.kind,scale:n,perim:fi(t),pointMode:!!(t.samplePoints&&t.samplePoints.length>0),currentIdx:0,appearedAt:0,glowOpacity:0,relocTween:null,relocNextIdx:-1,relocMul:0,envClock:0,cursorMode:!1,cursorArc:0,cursorTargetArc:0,lastTickMs:0,wanderS:0,wanderTargetS:0,wanderFrames:0,tintFrom:{r:255,g:255,b:255},tintTarget:{r:255,g:255,b:255},tintTween:null,tintHoldUntil:0,dX:Number.NaN,dY:Number.NaN,dAng:Number.NaN,dEX:Number.NaN,dEY:Number.NaN,dHOp:Number.NaN,dEOp:Number.NaN,dHaloTint:"",dExtraTint:"",dirty:!0,dEnv:-1};if(t.maskDataUrl){let m=new Image;m.onload=()=>{let S=document.createElement("canvas");S.width=g.width,S.height=g.height;let b=S.getContext("2d",{willReadFrequently:!0});if(!b)return;b.scale(i,i),b.drawImage(m,u,u,r,o);let A=b.getImageData(0,0,S.width,S.height).data,P=S.width*S.height,B=new Float32Array(P);for(let E=0,D=3;E<P;E++,D+=4)B[E]=A[D]/255;let L=pn(Float32Array.from(B),S.width,S.height,_i*i),q=0;for(let E=0;E<P;E++)L[E]>q&&(q=L[E]);let U=q>0?Mi/q:0,H=new Uint8ClampedArray(P);for(let E=0;E<P;E++)H[E]=Math.round(Math.max(B[E],L[E]*U)*255);x.maskAlpha=H,x.maskReady=!0,x.dirty=!0},m.src=t.maskDataUrl}else Zn(x,null);return x}function Zn(e,t){if(e.pointMode)return;let{margin:r,width:o,height:n,cornerRadius:i}=e,a=e.kind==="circle"?2:1;Rt(0,0,o,n,i,t,e.mO),Rt(a,a,o-2*a,n-2*a,Math.max(0,i-a),t,e.mI);let l=new Path2D;In(l,e.mO,r);let s=new Path2D;In(s,e.mO,r),In(s,e.mI,r);let c=new Path2D;c.rect(0,0,o+2*r,n+2*r),c.addPath(l),e.surroundPath=c,e.bandPath=s,e.maskReady=!0}function In(e,t,r){let o=t.xy;for(let n=0;n<t.n;n++){let i=o[n*2]+r,a=o[n*2+1]+r;n===0?e.moveTo(i,a):e.lineTo(i,a)}e.closePath()}function Si(e,t){if(!e)return 0;Rt(0,0,t.width,t.height,t.cornerRadius,e,t.mO);let r=0,o=t.mO.xy;for(let n=0;n<t.mO.n;n+=4)r+=o[n*2]*1.37+o[n*2+1];return r}function Ci(e,t){if(e.deform=t,!e.pointMode)if(t){let r=Si(t,e);r!==e.maskSum&&(e.maskSum=r,Zn(e,t),e.maskDeformed=!0,e.dirty=!0)}else e.maskDeformed&&(e.maskSum=Number.NaN,Zn(e,null),e.maskDeformed=!1,e.dirty=!0)}function Ri(e,t,r,o,n="dark"){var i;let{width:a,height:l,cornerRadius:s,perim:c}=e;if(c.length===0)return!1;let d=2,u=-1,h=e.currentIdx,f=0;for(let z=0;z<c.length;z++){let Y=c[z],Q=Dn(t,Y.x,Y.y,d);Q>u&&(u=Q,h=z),z===e.currentIdx&&(f=Q)}let g=e.appearedAt>0&&r-e.appearedAt<I.minDwellMs,p=I.baseOp+(I.peakOp-I.baseOp)*Nr(I.lumLo,I.lumHi,f),y=!g&&u-f>pi,w=t.cursorLight,x=Lt.enabled&&Lt.catchLight&&!e.pointMode&&!!w&&w.w>.02,m=un(a,l,s,e.kind);x&&(e.cursorTargetArc=hi(w.x,w.y,a,l,s,e.kind));let S=x?Math.min(1,I.peakOp*Lt.catchGain*w.w):0,b=e.lastTickMs>0?Math.min(200,Math.max(.5,r-e.lastTickMs)):zr;e.lastTickMs=r,e.envClock+=Math.min(b,wi);let A=z=>1-Math.pow(1-z,b/zr),P=Math.max(1,I.relocFadeMs),B=Math.max(1,I.relocFadeOutMs),L=-2,q=-3,U=()=>{e.appearedAt=r,e.wanderS=0,e.wanderTargetS=0,e.wanderFrames=0,e.relocTween=Ft(0,1,P,$n.smoothstep),Bt(e.relocTween,e.envClock)},H=z=>{e.relocNextIdx=z,e.relocTween=Ft(1,0,B,$n.smoothstep),Bt(e.relocTween,e.envClock)};if((i=e.relocTween)!=null&&i.done&&e.relocTween.to===0){let z=e.relocNextIdx;if(z===L&&!x&&(z=q),z===q)e.cursorMode=!1,e.appearedAt=0,e.relocTween=null;else if(z===L)e.cursorMode=!0,e.cursorArc=e.cursorTargetArc,e.glowOpacity=S,U();else{e.currentIdx=z;let Y=c[e.currentIdx],Q=Dn(t,Y.x,Y.y,d);e.glowOpacity=I.baseOp+(I.peakOp-I.baseOp)*Nr(I.lumLo,I.lumHi,Q),U()}}if((!e.relocTween||e.relocTween.done)&&(e.appearedAt===0?(x?(e.cursorMode=!0,e.cursorArc=e.cursorTargetArc,e.glowOpacity=S):(e.cursorMode=!1,e.currentIdx=h,e.glowOpacity=p),U()):x!==e.cursorMode?H(x?L:q):!e.cursorMode&&y&&H(h)),e.cursorMode){x&&(e.glowOpacity=S);let z=Math.max(.01,Math.min(1,Lt.catchFollow)),Y=1-Math.pow(1-z,b/(1e3/60)),Q=e.cursorTargetArc-e.cursorArc;Q=(Q%m+m*1.5)%m-m/2,e.cursorArc+=Q*Y}else e.glowOpacity+=(p-e.glowOpacity)*A(I.fadeRate);e.glowOpacity=Math.max(0,Math.min(1,e.glowOpacity)),e.relocMul=e.relocTween?Cr(e.relocTween,e.envClock):1;let E=un(a,l,s,e.kind)/rr(Fo,Bo,Io),D=I.wanderRange*E;e.wanderFrames+=b,e.wanderFrames>=gi&&(e.wanderTargetS=(Math.random()*2-1)*D,e.wanderFrames=0),e.wanderS+=(e.wanderTargetS-e.wanderS)*A(I.wanderLerp);let V,G,T,R,F;if(e.pointMode){let z=c[e.currentIdx];V=z.x+e.wanderS,G=z.y,T=0,R=V,F=G}else{let z=e.cursorMode?e.cursorArc:c[e.currentIdx].arc+e.wanderS,Y=I.inset*e.scale;Gt(z,a,l,s,Y,0,e.kind,Ce),V=Ce.x,G=Ce.y,T=mi(z,a,l,s,Y,e.kind);let Q=I.extraOutward*E*e.scale;Gt(z,a,l,s,Y,Q,e.kind,Ce),R=Ce.x,F=Ce.y}e.deform&&(e.deform(V,G,Ce),V=Ce.x,G=Ce.y,e.deform(R,F,Ce),R=Ce.x,F=Ce.y);let te=n==="light",ee=te?Ea(t,V,G,d):xo(t,V,G,d);e.tintTween?e.tintTween.done&&(te?(e.tintFrom={r:e.tintFrom.r+(e.tintTarget.r-e.tintFrom.r)*e.tintTween.val,g:e.tintFrom.g+(e.tintTarget.g-e.tintFrom.g)*e.tintTween.val,b:e.tintFrom.b+(e.tintTarget.b-e.tintFrom.b)*e.tintTween.val},e.tintTarget={...ee},e.tintTween=Ft(0,1,Bn),Bt(e.tintTween,r)):r>=e.tintHoldUntil&&(e.tintFrom={...e.tintTarget},e.tintTarget={...ee},e.tintTween=Ft(0,1,Bn),Bt(e.tintTween,r),e.tintHoldUntil=r+Ur)):(e.tintFrom={...ee},e.tintTarget={...ee},e.tintTween=Ft(0,1,Bn),Bt(e.tintTween,r),e.tintHoldUntil=te?0:r+Ur),Cr(e.tintTween,r);let ne=e.tintTween.val,$,v,_;if(te)$=Math.round(e.tintFrom.r+(e.tintTarget.r-e.tintFrom.r)*ne),v=Math.round(e.tintFrom.g+(e.tintTarget.g-e.tintFrom.g)*ne),_=Math.round(e.tintFrom.b+(e.tintTarget.b-e.tintFrom.b)*ne);else{let z=e.tintFrom.r+(e.tintTarget.r-e.tintFrom.r)*ne,Y=e.tintFrom.g+(e.tintTarget.g-e.tintFrom.g)*ne,Q=e.tintFrom.b+(e.tintTarget.b-e.tintFrom.b)*ne,ce=Math.max(z,Y,Q)||1;$=Math.round(255*(z/ce)),v=Math.round(255*(Y/ce)),_=Math.round(255*(Q/ce))}let C=`rgb(${$},${v},${_})`,k="#ffffff";if(te){let z=so($,v,_),[Y,Q,ce]=lo(z[0],Math.min(1,z[1]*xi),Math.max(bi,z[2]*vi));k=`rgb(${Y},${Q},${ce})`}let j=Math.max(0,Math.min(1,o))*(e.pointMode?I.pointGain:1),X=Math.min(1,e.glowOpacity*I.haloOpMul*j),ie=Math.min(1,e.glowOpacity*I.extraIntensity*j);if(Math.abs(e.relocMul-e.dEnv)>.002){let z=e.relocMul>=.998&&e.dEnv<.998;e.dEnv=e.relocMul,e.env.style.opacity=e.relocMul.toFixed(3),z&&(e.dirty=!0)}let ae=!!(e.relocTween&&!e.relocTween.done)||e.cursorMode,me=!(Math.abs(V-e.dX)<on&&Math.abs(G-e.dY)<on&&Math.abs(T-e.dAng)<yi&&Math.abs(R-e.dEX)<on&&Math.abs(F-e.dEY)<on),he=!(Math.abs(X-e.dHOp)<Dr&&Math.abs(ie-e.dEOp)<Dr),se=C!==e.dHaloTint||k!==e.dExtraTint;return(e.dirty||me||he||se)&&(e.dX=V,e.dY=G,e.dAng=T,e.dEX=R,e.dEY=F,e.dHOp=X,e.dEOp=ie,e.dHaloTint=C,e.dExtraTint=k,e.dirty=!1,Ei(e,V,G,T,R,F,X,ie,C,k)),ae}function Ei(e,t,r,o,n,i,a,l,s,c){let{ctx:d,canvas:u,dpr:h,margin:f}=e;if(d.setTransform(1,0,0,1,0,0),d.globalCompositeOperation="source-over",d.globalAlpha=1,d.clearRect(0,0,u.width,u.height),a<=.002&&l<=.002||!e.maskReady)return;let g=a>.002?Pr(e.halo,...Hr(s),e.haloTint):null,p=l>.002?c==="#ffffff"?e.extra.canvas:Pr(e.extra,...Hr(c),e.extraTint):null,y=S=>{g&&(d.save(),d.translate(t+f,r+f),d.rotate(o),d.globalAlpha=a*S,d.drawImage(g,-e.halo.ax,-e.halo.ay,e.halo.w,e.halo.h),d.restore()),p&&(d.save(),d.translate(n+f,i+f),d.rotate(o),d.globalAlpha=l*S,d.drawImage(p,-e.extra.ax,-e.extra.ay,e.extra.w,e.extra.h),d.restore())};if(!e.pointMode&&e.surroundPath&&e.bandPath){d.save(),d.scale(h,h),d.clip(e.surroundPath,"evenodd"),y(.5),d.restore(),d.save(),d.scale(h,h),d.clip(e.bandPath,"evenodd"),y(1),d.restore();return}d.save(),d.scale(h,h),y(1),d.restore();let w=e.maskAlpha;if(!w)return;let x=d.getImageData(0,0,u.width,u.height),m=x.data;for(let S=0,b=3;S<w.length;S++,b+=4){let A=w[S];if(A!==255){if(A===0){m[b]=0;continue}m[b]=(m[b]*A+127)/255}}d.putImageData(x,0,0)}var xt=[255,255,255];function Hr(e){if(e[0]==="#")return xt[0]=parseInt(e.slice(1,3),16),xt[1]=parseInt(e.slice(3,5),16),xt[2]=parseInt(e.slice(5,7),16),xt;let t=4,r=0,o=0;for(;t<e.length&&o<3;){let n=e.charCodeAt(t++);n>=48&&n<=57?r=r*10+(n-48):(n===44||n===41)&&(xt[o++]=r,r=0)}return xt}function Ti(e,t){e.pointMode===t.pointMode&&(t.currentIdx=Math.min(e.currentIdx,Math.max(0,t.perim.length-1)),t.appearedAt=e.appearedAt,t.glowOpacity=e.glowOpacity,t.relocTween=e.relocTween,t.relocNextIdx=e.relocNextIdx,t.relocMul=e.relocMul,t.envClock=e.envClock,t.cursorMode=e.cursorMode,t.cursorArc=e.cursorArc,t.cursorTargetArc=e.cursorTargetArc,t.lastTickMs=e.lastTickMs,t.wanderS=e.wanderS,t.wanderTargetS=e.wanderTargetS,t.wanderFrames=e.wanderFrames,t.tintFrom=e.tintFrom,t.tintTarget=e.tintTarget,t.tintTween=e.tintTween,t.tintHoldUntil=e.tintHoldUntil,t.dEnv=e.relocMul,t.env.style.opacity=e.relocMul.toFixed(3))}var Vr=Object.freeze({offsetY:1,blur:.5,alpha:.9,color:"#ffffff"});function ki(e,t,r){let o=Math.min(3,typeof window<"u"&&window.devicePixelRatio||1),n=Math.ceil(3*r.blur+Math.abs(r.offsetY)+1),i=t.width+2*n,a=t.height+2*n,l=document.createElement("canvas");l.className="metal-fx-rim-canvas",l.setAttribute("aria-hidden","true"),l.width=Math.ceil(i*o),l.height=Math.ceil(a*o),l.style.cssText=`position:absolute;left:${-n}px;top:${-n}px;width:${i}px;height:${a}px;pointer-events:none`;let s=l.getContext("2d"),c=document.createElement("canvas");c.width=l.width,c.height=l.height;let d=c.getContext("2d",{willReadFrequently:!0});if(!s||!d)return null;e.appendChild(l);let u={canvas:l,ctx:s,scratch:c,sctx:d,width:t.width,height:t.height,cornerRadius:t.cornerRadius,kind:t.kind,ring:t.ring,margin:n,dpr:o,opts:r,mO:Ct(),mI:Ct(),sum:Number.NaN};return Lo(u,null,!0),u}function Wr(e,t,r){let o=t.xy;for(let n=0;n<t.n;n++){let i=o[n*2]+r,a=o[n*2+1]+r;n===0?e.moveTo(i,a):e.lineTo(i,a)}e.closePath()}function Lo(e,t,r=!1){let{width:o,height:n,cornerRadius:i,ring:a,margin:l,dpr:s}=e;Rt(0,0,o,n,i,t,e.mO),Rt(a,a,o-2*a,n-2*a,Math.max(0,i-a),t,e.mI);let c=0,d=e.mO.xy;for(let E=0;E<e.mO.n;E+=4)c+=d[E*2]*1.37+d[E*2+1];if(!r&&c===e.sum)return;e.sum=c;let{sctx:u,scratch:h,ctx:f,canvas:g,opts:p}=e,y=h.width,w=h.height;u.setTransform(1,0,0,1,0,0),u.clearRect(0,0,y,w),u.scale(s,s),u.fillStyle="#fff",u.beginPath(),Wr(u,e.mO,l),Wr(u,e.mI,l),u.fill("evenodd");let x=u.getImageData(0,0,y,w).data,m=y*w,S=new Float32Array(m);for(let E=0,D=3;E<m;E++,D+=4)S[E]=x[D]/255;let b=Math.round(p.offsetY*s)*y,A=new Float32Array(m);if(b>=0)for(let E=0;E<m;E++)A[E]=Math.max(0,S[E]-(E>=b?S[E-b]:0));else for(let E=0;E<m;E++)A[E]=Math.max(0,S[E]-(E-b<m?S[E-b]:0));let P=pn(A,y,w,p.blur*s),B=parseInt(p.color.slice(1,3),16),L=parseInt(p.color.slice(3,5),16),q=parseInt(p.color.slice(5,7),16),U=f.createImageData(y,w),H=U.data;for(let E=0,D=0;E<m;E++,D+=4)H[D]=B,H[D+1]=L,H[D+2]=q,H[D+3]=Math.round(Math.min(1,P[E]*S[E]*p.alpha)*255);f.setTransform(1,0,0,1,0,0),f.putImageData(U,0,0)}function Gr(e){e&&e.canvas.remove()}var ln=12,qr=32,Xr=1,Yr=.55,Oi=1,Ai=1,Fi=.85,Bi=0,Ii=1.3,jr=3.6,Li=.7,Pi=1,Ni=.52,zi=1,Ui=.044,Di=235,$i=2.535,Qr=.7,Hi=.5,Vi=new Set(["INPUT","TEXTAREA","SELECT","OPTION"]);function Wi(e,t){let r=Math.max(e.left-t.right,t.left-e.right,0),o=Math.max(e.top-t.bottom,t.top-e.bottom,0);return Math.sqrt(r*r+o*o)}function Gi(e,t,r,o){return!(Math.min(e.bottom,t.bottom)-Math.max(e.top,t.top)<r||Math.max(e.left-t.right,t.left-e.right,0)>o)}function qi(e,t,r,o){return Math.min(e.right,t.right)-Math.max(e.left,t.left)<r?!1:Math.max(e.top-t.bottom,t.top-e.bottom,0)<=o}function at(e,t,r,o,n,i){let a=Math.max(0,Math.min(i,o*.5,n*.5)),l=e.roundRect;if(typeof l=="function"){l.call(e,t,r,o,n,a);return}e.moveTo(t+a,r),e.lineTo(t+o-a,r),e.quadraticCurveTo(t+o,r,t+o,r+a),e.lineTo(t+o,r+n-a),e.quadraticCurveTo(t+o,r+n,t+o-a,r+n),e.lineTo(t+a,r+n),e.quadraticCurveTo(t,r+n,t,r+n-a),e.lineTo(t,r+a),e.quadraticCurveTo(t,r,t+a,r)}function Po(e,t,r,o,n){if(!n.flipX&&!n.flipY){e.drawImage(t,n.sx??0,n.sy??0,r,o,n.x,n.y,n.w,n.h);return}e.save(),n.flipX&&(e.translate(n.x+n.w,0),e.scale(-1,1)),n.flipY&&(e.translate(0,n.y+n.h),e.scale(1,-1)),e.drawImage(t,n.sx??0,n.sy??0,r,o,n.flipX?0:n.x,n.flipY?0:n.y,n.w,n.h),e.restore()}var Xi=4;function Yi(e,t,r,o,n,i,a){if(o<=2*a||n<=2*a){e.beginPath(),at(e,t,r,o,n,i),e.clip();return}e.beginPath(),at(e,t,r,o,n,i),at(e,t+a,r+a,o-2*a,n-2*a,Math.max(0,i-a)),e.clip("evenodd")}function ji(e,t,r,o,n,i,a,l,s,c,d,u){let h=u??Math.max(1,Math.round((ln+Xi*3)*d)),f=Math.max(0,a),g=!0;for(let p=0;p<3&&f>1e-4;p++){let y=Math.min(1,f);e.save(),Yi(e,c.x,c.y,c.w,c.h,c.r,h),e.globalCompositeOperation=g?"source-over":"lighter",g=!1,e.globalAlpha=y,Po(e,t,r,o,s),e.globalAlpha=1,e.globalCompositeOperation="destination-in",e.fillStyle=l,e.fillRect(0,0,n,i),e.restore(),f-=y}}function No(e,t,r,o,n,i,a){let l=a|0;if(l<1||o<=2*l||n<=2*l){e.beginPath(),at(e,t,r,o,n,i),e.clip();return}e.beginPath(),at(e,t,r,o,n,i),at(e,t+l,r+l,o-2*l,n-2*l,Math.max(0,i-l)),e.clip("evenodd")}function Qi(e,t,r,o,n,i,a,l,s,c,d,u){let h=l*d,f=!0;for(let g=0;g<3&&h>1e-4;g++){let p=Math.min(1,h);e.save(),No(e,a.x,a.y,a.w,a.h,a.r,s),e.globalCompositeOperation=f?"source-over":"lighter",f=!1,e.globalAlpha=p,Po(e,t,r,o,u),e.globalAlpha=1,e.globalCompositeOperation="destination-in",e.fillStyle=c,e.fillRect(0,0,n,i),e.restore(),h-=p}}function Ji(e,t,r,o,n,i,a,l){let s=e.createLinearGradient(o,n,i,a);s.addColorStop(0,`rgba(255,255,255,${l.toFixed(3)})`),s.addColorStop(.5,`rgba(255,255,255,${(l*.45).toFixed(3)})`),s.addColorStop(1,"rgba(255,255,255,0)"),e.save(),No(e,t.x,t.y,t.w,t.h,t.r,r),e.globalCompositeOperation="lighter",e.lineWidth=r*2,e.strokeStyle=s,e.beginPath(),at(e,t.x,t.y,t.w,t.h,t.r),e.stroke(),e.restore()}function zo(e){let t=getComputedStyle(e),r=[parseFloat(t.borderTopLeftRadius)||0,parseFloat(t.borderTopRightRadius)||0,parseFloat(t.borderBottomRightRadius)||0,parseFloat(t.borderBottomLeftRadius)||0].filter(o=>o>0);return r.length?Math.min.apply(null,r):0}function Uo(e){let t=getComputedStyle(e),r=Math.max(parseFloat(t.borderTopWidth)||0,parseFloat(t.borderRightWidth)||0,parseFloat(t.borderBottomWidth)||0,parseFloat(t.borderLeftWidth)||0),o=0,n=0,i=t.boxShadow;if(i&&i!=="none"){let l=i.replace(/rgba?\([^)]*\)/g,d=>d.replace(/,/g,"\0")).split(/,\s*/),s=1/0,c=1/0;for(let d of l){let u=d.match(/-?\d+(?:\.\d+)?px/g);if(!u||u.length<4)continue;let h=parseFloat(u[3]);h>0&&(/\binset\b/.test(d)?h<s&&(s=h):h<c&&(c=h))}Number.isFinite(s)&&(o=s),Number.isFinite(c)&&(n=c)}let a=Math.max(r,n);return{width:Math.max(r,o,n)||1,outerCssPx:a}}function Jr(e){e.cornerRadius=zo(e.el);let t=Uo(e.el);e.hairlineWidth=t.width,e.hairlineOuterCssPx=t.outerCssPx}function Ki(e){typeof ResizeObserver<"u"&&(e.resizeObserver=new ResizeObserver(()=>Jr(e)),e.resizeObserver.observe(e.el)),typeof MutationObserver<"u"&&(e.mutationObserver=new MutationObserver(()=>Jr(e)),e.mutationObserver.observe(e.el,{attributes:!0,attributeFilter:["style","class"]}))}function Zi(e){var t,r;(t=e.resizeObserver)==null||t.disconnect(),e.resizeObserver=null,(r=e.mutationObserver)==null||r.disconnect(),e.mutationObserver=null}var Qe=new Set,es=Object.freeze({enabled:!0,radius:11.5,strength:.57,penumbra:.55,falloff:.21,edgeFade:.7,softness:.24,repaintMs:36}),gn={...es};var Xe=null,Ln=0,Kr=0,Zr=!1;function or(){Ln!==0||typeof requestAnimationFrame>"u"||(Ln=requestAnimationFrame(e=>{if(Ln=0,e-Kr<gn.repaintMs){or();return}Kr=e,$o()}))}var dn=!1;function ts(e,t){let r=gn.radius;for(let o of Qe){let n=o.anchorEl.getBoundingClientRect(),i=o.el.getBoundingClientRect(),a=Math.min(n.left,i.left)-r,l=Math.max(n.right,i.right)+r,s=Math.min(n.top,i.top)-r,c=Math.max(n.bottom,i.bottom)+r;if(e>=a&&e<=l&&t>=s&&t<=c)return!0}return!1}function eo(e){if(Xe={x:e.clientX,y:e.clientY},!gn.enabled)return;let t=ts(e.clientX,e.clientY);(t||dn)&&or(),dn=t}function an(){Xe=null,dn&&or(),dn=!1}function Do(e){typeof document>"u"||e===Zr||(Zr=e,e?(document.addEventListener("pointermove",eo,{passive:!0}),document.addEventListener("pointerleave",an),window.addEventListener("blur",an)):(document.removeEventListener("pointermove",eo),document.removeEventListener("pointerleave",an),window.removeEventListener("blur",an),Xe=null))}function ns(e,t,r,o,n,i,a,l,s){if(!Xe)return;let c=gn;if(!c.enabled||c.strength<=0)return;let d=c.radius,u,h,f,g,p,y;if(n){let T=r.left>=o.right;u=T?o.right:r.right,h=T?r.left:o.left,f=Xe.x,g=Xe.y,p=Math.max(r.top,o.top),y=Math.min(r.bottom,o.bottom)}else{let T=r.top>=o.bottom;u=T?o.bottom:r.bottom,h=T?r.top:o.top,f=Xe.y,g=Xe.x,p=Math.max(r.left,o.left),y=Math.min(r.right,o.right)}let w=Math.min(u,h),x=Math.max(u,h),m=Math.max(1,x-w);if(f<w-d||f>x+d||g<p-d||g>y+d)return;let S=Math.max(0,Math.min(1,Math.abs(f-u)/m)),b=Math.max(.5,d*c.edgeFade),A=Math.min(1,Math.min(f-(w-d),x+d-f)/b),P=Math.min(1,Math.min(g-(p-d),y+d-g)/b),B=c.strength*(1-c.falloff*S)*A*P;if(B<=.001)return;let L=d*s*(1+c.penumbra*S),q=n?(g-o.top+l)*s:(g-o.left+l)*s,U=Math.max(0,Math.min(.5,(1-c.softness)*.5)),H=Math.max(.001,.5-U),E=n?a:i,D=Math.max(0,Math.floor(q-L)),V=Math.min(E,Math.ceil(q+L));if(V<=D)return;let G=new Float32Array(V-D);for(let T=D;T<V;T++){let R=(T+.5-(q-L))/(2*L),F=R<H?R/H:R>1-H?(1-R)/H:1;G[T-D]=1-B*Math.max(0,Math.min(1,F))}for(let T of[e,t]){let R=n?0:D,F=n?D:0,te=n?i:V-D,ee=n?V-D:a,ne=T.getImageData(R,F,te,ee),$=ne.data;if(n)for(let v=0;v<ee;v++){let _=G[v];if(!(_>=.999))for(let C=v*te*4+3,k=(v+1)*te*4;C<k;C+=4)$[C]=$[C]*_}else for(let v=0;v<ee;v++)for(let _=0;_<te;_++){let C=G[_];if(C>=.999)continue;let k=(v*te+_)*4+3;$[k]=$[k]*C}T.putImageData(ne,R,F)}}var Ne=null,bt=null,wt=null,yt=null;function rs(e,t){return Ne||(Ne=document.createElement("canvas"),bt=document.createElement("canvas"),wt=Ne.getContext("2d",{alpha:!0}),yt=bt.getContext("2d",{alpha:!0})),!wt||!yt||!Ne||!bt?!1:(Ne.width!==e&&(Ne.width=e,bt.width=e),Ne.height!==t&&(Ne.height=t,bt.height=t),wt.setTransform(1,0,0,1,0,0),yt.setTransform(1,0,0,1,0,0),wt.globalCompositeOperation="source-over",yt.globalCompositeOperation="source-over",wt.clearRect(0,0,e,t),yt.clearRect(0,0,e,t),!0)}function os(e,t,r,o=1){if(typeof document>"u"||Vi.has(e.tagName))return null;for(let g of Qe)if(g.el===e)return g.strength=o,g;let n=document.createElement("div");n.setAttribute("data-metal-fx-reflection",""),n.setAttribute("aria-hidden","true");let i=document.createElement("canvas");i.className="metal-fx-reflection-canvas";let a=i.getContext("2d",{alpha:!0,willReadFrequently:!0});if(!a)return null;let l=document.createElement("canvas");l.className="metal-fx-reflection-stroke-canvas";let s=l.getContext("2d",{alpha:!0,willReadFrequently:!0});if(!s)return null;n.appendChild(i),n.appendChild(l);let c=getComputedStyle(e),d=!1;c.position==="static"&&(e.style.position="relative",d=!0);let u=!1;c.isolation!=="isolate"&&(e.style.isolation="isolate",u=!0),e.setAttribute("data-metal-fx-reflect-host",""),e.insertBefore(n,e.firstChild);let h=Uo(e),f={el:e,anchor:t,anchorEl:r,strength:o,wrap:n,canvas:i,ctx:a,strokeCanvas:l,strokeCtx:s,cornerRadius:zo(e),hairlineWidth:h.width,hairlineOuterCssPx:h.outerCssPx,appliedPositionRelative:d,appliedIsolation:u,resizeObserver:null,mutationObserver:null};return Ki(f),Qe.add(f),Do(!0),f}function as(e){for(let t of Qe)if(t.el===e){Zi(t),t.canvas.width=0,t.canvas.height=0,t.strokeCanvas.width=0,t.strokeCanvas.height=0,t.wrap.parentNode===t.el&&t.el.removeChild(t.wrap),t.el.removeAttribute("data-metal-fx-reflect-host"),t.appliedPositionRelative&&(t.el.style.position=""),t.appliedIsolation&&(t.el.style.isolation=""),Qe.delete(t),Qe.size===0&&Do(!1);return}}function is(e,t,r,o,n){if(o<1||n<1)return null;let i=e.getContext("2d");if(!i)return null;let a=i.getImageData(t,r,o,n).data,l=o,s=n,c=-1,d=-1;for(let u=0;u<n;u++){let h=u*o;for(let f=0;f<o;f++)a[(h+f)*4+3]>8&&(f<l&&(l=f),f>c&&(c=f),u<s&&(s=u),u>d&&(d=u))}return c<0?null:{x:t+l,y:r+s,w:c-l+1,h:d-s+1}}function $o(){if(Qe.size===0)return;let e=typeof window<"u"&&window.devicePixelRatio||1,t=new Map;for(let r of Qe){let o=r.el.getBoundingClientRect(),n=t.get(r.anchorEl);if(n||(n=r.anchorEl.getBoundingClientRect(),t.set(r.anchorEl,n)),o.width<1||o.height<1||n.width<1||n.height<1)continue;let i=r.el.hasAttribute("data-metal-fx-text");if(i&&!r.glyphStyled&&(r.canvas.style.filter="blur(0.4px) saturate(1.35) brightness(1.2)",r.glyphStyled=!0),!Gi(n,o,Xr,qr)&&!qi(n,o,Xr,qr)){r.canvas.width!==1&&(r.canvas.width=1,r.canvas.height=1),r.strokeCanvas.width!==1&&(r.strokeCanvas.width=1,r.strokeCanvas.height=1);continue}let a=i&&!!r.anchor.mask;a&&!r.anchor.wantRaw&&(r.anchor.wantRaw=!0),r.anchor.wantRing||(r.anchor.wantRing=!0);let l=!!r.anchor.deform&&!!r.anchor.ringCanvas,s=a&&r.anchor.rawCanvas?r.anchor.rawCanvas:l?r.anchor.ringCanvas:r.anchor.canvas,c=Math.round(r.anchor.overscan*e),d=c,u=c,h=(s.width|0)-2*c,f=(s.height|0)-2*c;if(r.anchor.mask&&!a){let ee=is(s,d,u,h,f);ee&&(d=ee.x,u=ee.y,h=ee.w,f=ee.h)}if(h<4||f<4)continue;let g=(n.left+n.right)*.5,p=(n.top+n.bottom)*.5,y=(o.left+o.right)*.5,w=(o.top+o.bottom)*.5,x=g-y,m=p-w,S=Math.max(n.left-o.right,o.left-n.right,0),b=Math.max(n.top-o.bottom,o.top-n.bottom,0),A=S>=b,P=Wi(n,o),B=1-Math.min(1,P/ln);B=B*B*(3-2*B);let L=Yr+(Oi-Yr)*B,q=Math.min(jr,L*Ii*Li)*r.strength,U=n.left>=o.left&&n.right<=o.right&&n.top>=o.top&&n.bottom<=o.bottom?[!0,!1]:[A],H=r.anchor.scale??1,E=Math.max(Pi*H,r.hairlineWidth),D=Math.max(1,Math.round(E*e)),V=Math.max(1,Math.round(Math.max(zi*H,r.hairlineWidth)*e)),G=r.hairlineOuterCssPx;r.wrap.style.inset=`${-G}px`,r.wrap.style.borderRadius=`${Math.max(0,r.cornerRadius)}px`;let T=Math.max(1,Math.round((o.width+G*2)*e)),R=Math.max(1,Math.round((o.height+G*2)*e));r.canvas.width!==T&&(r.canvas.width=T),r.canvas.height!==R&&(r.canvas.height=R),r.strokeCanvas.width!==T&&(r.strokeCanvas.width=T),r.strokeCanvas.height!==R&&(r.strokeCanvas.height=R);let F=r.ctx;F.setTransform(1,0,0,1,0,0),F.clearRect(0,0,T,R);let te=r.strokeCtx;te.setTransform(1,0,0,1,0,0),te.clearRect(0,0,T,R);for(let[ee,ne]of U.entries()){let $=ee>0&&rs(T,R),v=$?wt:F,_=$?yt:te,C=Math.min((i?ln*1.5:ln)*e,Math.max(T,R)),k,j,X,ie;ne?(k=x>0?T:0,X=x>0?T-C:C,j=R*.5,ie=R*.5):(j=m>0?R:0,ie=m>0?R-C:C,k=T*.5,X=T*.5);let ae=F.createLinearGradient(k,j,X,ie);ae.addColorStop(0,`rgba(0,0,0,${Ai})`),ae.addColorStop(.5,`rgba(0,0,0,${Fi})`),ae.addColorStop(1,`rgba(0,0,0,${Bi})`);let me=h/e,he=i?Math.max(1,Math.min(ne?T:R,Math.round(ne?h:f))):Math.max(1,Math.round(Di*Math.max(.1,me/140)*e)),se,z,Y,Q,ce=!1,Ee=!1;if(ne){let J=Math.max(n.top,o.top),re=Math.min(n.bottom,o.bottom);ce=!0,se=x>0?T-he:0,z=Math.round((J-o.top+G)*e),Y=he,Q=Math.max(1,Math.round((re-J)*e))}else{let J=Math.max(n.left,o.left),re=Math.min(n.right,o.right);Ee=!0,se=Math.round((J-o.left+G)*e),z=m>0?R-he:0,Y=Math.max(1,Math.round((re-J)*e)),Q=he}let Me={x:se,y:z,w:Y,h:Q,flipX:ce,flipY:Ee,sx:d,sy:u},be={x:0,y:0,w:T,h:R,r:Math.max(0,r.cornerRadius*e)},N=i?Math.min(1,q*Qr):Math.min(jr,q*$i*Qr*Hi);ji(v,s,h,f,T,R,N,ae,Me,be,e,i?Math.max(T,R):void 0),i||(Qi(_,s,h,f,T,R,be,q,D,ae,Ni,Me),Ji(_,be,V,k,j,X,ie,Math.min(.85,Ui*q))),$&&(F.globalCompositeOperation="lighter",F.drawImage(Ne,0,0),te.globalCompositeOperation="lighter",te.drawImage(bt,0,0))}for(let ee of U)ns(F,te,n,o,ee,T,R,G,e);F.globalCompositeOperation="source-over",te.globalCompositeOperation="source-over"}}var Pn=!1,to=0;function ss(){Pn||(Pn=!0,!(typeof requestAnimationFrame>"u")&&requestAnimationFrame(e=>{Pn=!1,!(e-to<aa)&&(to=e,$o())}))}var no="metal-fx-styles",ls=`
.metal-fx-root {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  isolation: isolate;
  overflow: visible;
  background: #272727;
  color: #f8f8f8;
}
.metal-fx-root[data-theme='light'] {
  background: #ffffff;
  color: #1d1d1d;
}

.metal-fx-root::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  z-index: 2;
  box-shadow: inset 0 0 50px 0 rgba(255, 255, 255, 0.02);
}
.metal-fx-root[data-theme='light']::before {
  box-shadow: inset 0 0 50px 0 rgba(0, 0, 0, 0.02);
}

.metal-fx-root::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  z-index: 4;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1);
}
.metal-fx-root[data-theme='light']::after {
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.06);
}
/* Circle variant gets a thicker outer rim than the button variant. */
.metal-fx-root[data-variant='circle']::after {
  box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.1);
}
.metal-fx-root[data-theme='light'][data-variant='circle']::after {
  box-shadow: inset 0 0 0 2px rgba(0, 0, 0, 0.06);
}

.metal-fx-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  z-index: 0;
  pointer-events: none;
  border-radius: inherit;
}

/* The inner spacer \u2014 defines the inset geometry where the metal ring meets
   the interior (3 px for Button, 1-2 px for Circle) and carries the Circle dark
   hairline ('box-shadow: inset' rules below). Intentionally transparent so
   the wrapper's background propagates through to the punched shader centre,
   giving consumers a single surface tone to override. See "Single-surface
   background" in the file header for the rationale. */
.metal-fx-inner {
  position: absolute;
  inset: 3px;
  border-radius: inherit;
  z-index: 1;
  pointer-events: none;
}

.metal-fx-root[data-variant='button'][data-shape='pill'] .metal-fx-inner {
  border-radius: calc(var(--mfx-radius, 20px) - 3px);
}
.metal-fx-root[data-variant='button'][data-shape='circle'] .metal-fx-inner {
  border-radius: calc(var(--mfx-radius, 16px) - 3px);
}
.metal-fx-root[data-variant='circle'][data-shape='pill'] .metal-fx-inner {
  inset: 0;
  border-radius: var(--mfx-radius, 20px);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.45);
}
.metal-fx-root[data-variant='circle'][data-shape='circle'] .metal-fx-inner {
  inset: 0;
  border-radius: var(--mfx-radius, 16px);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.45);
}
/* Circle-variant hairline alpha \u2014 light mode.
   Source-of-truth: index.html L2261-2267. The 0.45-alpha black inset that
   reads as a single-pixel frame against the dark interior is too heavy
   on a #ffffff inner: it ends up looking like a hard 2-px black ring
   against the iridescent shader. Suppressed entirely (alpha 0) \u2014 the
   shader's own iridescent rim already defines the silhouette in light
   mode, so an extra dark hairline only competes with it. The rule is
   kept (rather than deleted) as a tunable hook in case a future variant
   wants to re-introduce a soft edge. NOTE: we keep the dark-mode inset
   and border-radius values because \u2014 unlike index.html \u2014 our renderer
   does NOT overscan the canvas in light mode, so there is no 1-px gap
   between inner element and shader to compensate for. */
.metal-fx-root[data-theme='light'][data-variant='circle'][data-shape='pill'] .metal-fx-inner,
.metal-fx-root[data-theme='light'][data-variant='circle'][data-shape='circle'] .metal-fx-inner {
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0);
}

/* \u2500\u2500\u2500 Combined glow SVG (z=3) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
   Single SVG per instance that holds BOTH the wide-halo group
   (#mfx_haloTravel) and the catch-light group (#mfx_extraTravel), exactly
   mirroring canonical's _buildGlowSvgInner (index.html L8078). One
   mix-blend-mode: screen lifts the combined composite onto the shader
   ring; per-frame opacity attributes on each inner group still drive the
   independent fade-in / fade-out cycles for the halo and the catch-light.

   Why a single SVG: the circle variant anchors halo + catch-light at the same
   perimeter point, so they overlap in the bright zone. Two separately-
   screened SVGs would double-screen the overlap (A + B + C - AB - AC -
   BC + ABC instead of A + B + C - AB - AC once both groups composite
   in source-over inside one SVG and then screen against the host once).
   That overlap looked muted versus canonical specifically on the circle
   variant where both layers travel together.

   Source-of-truth opacity: #btnGlowSvg drops to 0.7 in dark and 0.2746 in
   light (index.html L632/L643). */
.metal-fx-glow-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  z-index: 3;
  pointer-events: none;
  opacity: 0.7;
}
.metal-fx-root[data-theme='light'] .metal-fx-glow-svg {
  /* Light-mode 1-px overscan mirrors .btn-glow-svg in metal.html so the
     halo stays glued to the visible silhouette (the shader ring there sits
     1 px outside the host's padding box). */
  inset: -1px;
  width: calc(100% + 2px);
  height: calc(100% + 2px);
  mix-blend-mode: multiply;
  /* Source-of-truth: html[data-theme="light"] #btnGlowSvg { opacity: 0.2746 }
     \u2192 \u221235 % from 0.4225 from the original 0.7 dark-mode opacity. */
  opacity: 0.2746;
  filter: saturate(5.355) brightness(0.78);
}
/* Circle light-mode small variants (e.g. 36\xD736 send button): the geometrically
   shrunk halo loses density when multiplied against #ffffff. Mirror the
   canonical override at index.html L2316 \u2014 bump saturation + drop brightness
   so the small glow holds together visually. */
.metal-fx-root[data-variant='circle'][data-shape='circle'][data-theme='light'] .metal-fx-glow-svg {
  filter: saturate(7.5) brightness(0.6);
}

/* The wrapped child \u2014 hoisted into z=5 so it sits above every overlay, with
   normalized chrome so consumer button styles don't fight the metal frame. */
.metal-fx-content {
  position: relative;
  z-index: 5;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  pointer-events: none;
}
.metal-fx-content > * {
  pointer-events: auto;
}
.metal-fx-root[data-normalize='true'] .metal-fx-content > * {
  background: transparent !important;
  border: 0 !important;
  outline: 0 !important;
  box-shadow: none !important;
  /* Sizing: we deliberately DO NOT force \`width: 100%; height: 100%\` on the
     child here. That used to be the contract ("the wrapper is the visible
     button surface; the child stretches to fill it"), but it created a cyclic
     percentage dependency: the wrapper is \`inline-flex\` with no intrinsic
     size, .metal-fx-content is \`width/height: 100%\` of the wrapper, and the
     child was \`100%\` of .metal-fx-content. With nothing breaking the cycle,
     icon-only / class-sized children collapsed.

     The new contract: the child sizes itself (intrinsic content, CSS class,
     or inline style \u2014 all work), and the wrapper's \`inline-flex\` wraps it
     tightly. Consumers who want a metal frame BIGGER than the child (e.g.
     padding around an icon) size <MetalFx style={{ width, height }}> AND
     explicitly set width/height on the child to fill (or accept that the
     child renders at its intrinsic size, centered).

     Typography is intentionally NOT touched. We used to apply
     \`color: inherit; font: inherit;\` here to "match" the wrapper, but
     \`font: inherit\` is a shorthand that overrides font-family, font-size,
     font-weight, AND line-height on the child \u2014 which (a) shrank the
     button height (line-height changes propagate through the flex
     content box) and (b) scaled em-based icons / font-icons inside the
     child to whatever the wrapper inherited. The wrapper now stays out
     of the child's typography entirely; consumers who want typographic
     normalization can apply it themselves on the child element. */
}

[data-metal-fx-reflection] {
  position: absolute;
  inset: 0;
  pointer-events: none;
  border-radius: inherit;
  overflow: hidden;
  z-index: 0;
  isolation: isolate;
}
.metal-fx-reflection-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  filter: blur(4px) saturate(1.2) brightness(1.58);
}
.metal-fx-reflection-stroke-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  filter: saturate(1.35) brightness(1.75);
}
/* Hosts that participate as reflection targets need positioning + isolation
   so the wrap composites only against the host (not the parent stack). The
   wrap injects these inline as well, but stating them here keeps reflections
   working on hosts that already have other inline styles applied. */
[data-metal-fx-reflect-host] {
  isolation: isolate;
}
`,Nn=!1;function cs(){if(Nn||typeof document>"u")return;if(document.getElementById(no)){Nn=!0;return}let e=document.createElement("style");e.id=no,e.textContent=ls,document.head.appendChild(e),Nn=!0}cs();var us={position:"absolute",inset:0,width:"100%",height:"100%"},ds={position:"absolute",inset:3},hs={position:"absolute",inset:0,pointerEvents:"none",zIndex:3,borderRadius:"inherit"},ms={position:"absolute",inset:0,pointerEvents:"none",zIndex:4},Dt=new Map;function fs(){let e=globalThis;e.__MFX_DEBUG__&&(e.__mfxGlow=Dt)}za((e,t)=>{let r=Dt.get(e);return r?Ri(r.handles,e,t,e.opacityMul*e.glowGain,r.themeRef.current):!1});function ps(e){let[t,r]=(0,W.useState)(()=>e!=="auto"?e:typeof window>"u"||!window.matchMedia||window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");return(0,W.useEffect)(()=>{if(e!=="auto"){r(e);return}if(typeof window>"u"||!window.matchMedia)return;let o=window.matchMedia("(prefers-color-scheme: dark)"),n=()=>r(o.matches?"dark":"light");return n(),o.addEventListener("change",n),()=>o.removeEventListener("change",n)},[e]),t}var Xt=(0,W.forwardRef)(function({children:e,variant:t="button",preset:r="chromatic",theme:o="auto",strength:n=1,glowGain:i=1,paused:a=!1,borderRadius:l,normalizeHostStyles:s=!0,reflectionTargets:c,disableGlow:d=!1,innerShadow:u,shaderScale:h,ringCssPx:f,scale:g=1,mask:p,glowMode:y="mask",className:w,style:x,...m},S){let b=(0,W.useRef)(null),A=(0,W.useRef)(null),P=(0,W.useRef)(null),B=(0,W.useRef)(null),L=(0,W.useRef)(null),q=(0,W.useRef)(null),U=(0,W.useRef)(null),H=(0,W.useRef)(null),E=(0,W.useRef)("dark"),D=(0,W.useRef)(0),[V,G]=(0,W.useState)(!1),T=ps(o),R=(0,W.useMemo)(()=>tr(),[]);E.current=T;let F=t==="circle"?"circle":"pill",te=!d;(0,W.useImperativeHandle)(S,()=>b.current,[]);let ee=($,v)=>{if(F==="circle")return Math.min($,v)/2;let _=typeof l=="number"?l:(()=>{var C;let k=(C=q.current)==null?void 0:C.firstElementChild;if(k){let j=parseFloat(getComputedStyle(k).borderTopLeftRadius);if(Number.isFinite(j)&&j>0)return j}return D.current})();return Math.min(_,Math.min($,v)/2)};(0,W.useEffect)(()=>{R&&Na(r,T)},[r,T,R]),(0,W.useEffect)(()=>{let $=U.current;$&&gt($,{mask:p??null})},[p]),(0,W.useEffect)(()=>{let $=U.current;$&&gt($,{paused:a})},[a]),(0,W.useEffect)(()=>{let $=U.current;if(!$)return;let v={};h!==void 0&&(v.shaderScale=h),f!==void 0&&(v.ringCssPx=f),g!==void 0&&(v.scale=g),Object.keys(v).length>0&&gt($,v)},[h,f,g]),(0,W.useLayoutEffect)(()=>{let $=A.current,v=b.current,_=P.current;if(!$||!v||!R)return;{let N=getComputedStyle(v),J=parseFloat(N.borderTopLeftRadius);D.current=Number.isFinite(J)?J:0}let C=()=>{let N=v.getBoundingClientRect(),J=Math.max(1,Math.round(N.width)),re=Math.max(1,Math.round(N.height));return{cssWidth:J,cssHeight:re,cornerRadius:ee(J,re)}},k=C();U.current=ka({onComposite:()=>{let N=U.current,J=H.current;N&&J&&Ci(J,N.deform);let re=L.current;N&&re&&Lo(re,N.deform)},hostCanvas:$,cssWidth:k.cssWidth,cssHeight:k.cssHeight,cornerRadius:k.cornerRadius,kind:F,paused:a,shaderScale:h,ringCssPx:f,scale:g,mask:p??null,onFirstCopy:()=>G(!0)}),v.style.setProperty("--mfx-radius",`${k.cornerRadius}px`),v.style.borderRadius=`${k.cornerRadius}px`;let j=(N,J)=>{if(!p||y==="ring")return{};let re=window.devicePixelRatio||1,fe=document.createElement("canvas");fe.width=Math.max(1,Math.round(N*re)),fe.height=Math.max(1,Math.round(J*re));let st=fe.getContext("2d");if(!st)return{};st.fillStyle="#fff",p(st,fe.width,fe.height,re);let lt=st.getImageData(0,0,fe.width,fe.height).data,Yt=[],De=Math.max(1,Math.round(2*re));for(let ct=De>>1;ct<fe.height;ct+=De)for(let Be=De>>1;Be<fe.width;Be+=De)lt[(ct*fe.width+Be)*4+3]>128&&Yt.push({x:Be/re,y:ct/re});return{samplePoints:Yt,maskDataUrl:fe.toDataURL("image/png")}};_&&(H.current=$r(_,{width:k.cssWidth,height:k.cssHeight,cornerRadius:k.cornerRadius,kind:F,scale:g,...j(k.cssWidth,k.cssHeight)}));let X=N=>{if(!_)return;let J=H.current;_.innerHTML="",H.current=$r(_,{width:N.cssWidth,height:N.cssHeight,cornerRadius:N.cornerRadius,kind:F,scale:g,...j(N.cssWidth,N.cssHeight)}),J&&Ti(J,H.current);let re=U.current;re&&H.current&&Dt.set(re,{handles:H.current,themeRef:E})},ie=()=>u?u===!0?Vr:{...Vr,...u}:null,ae=N=>{let J=B.current,re=U.current;Gr(L.current),L.current=null;let fe=ie();!J||!re||!fe||(L.current=ki(J,{width:N.cssWidth,height:N.cssHeight,cornerRadius:N.cornerRadius,kind:F,ring:re.ringCssPx},fe))};ae(k);let me=0,he=k.cssWidth,se=k.cssHeight,z=k.cornerRadius,Y=new ResizeObserver(()=>{me===0&&(me=requestAnimationFrame(()=>{me=0;let N=C(),J=U.current;!J||Math.abs(N.cssWidth-he)<.5&&Math.abs(N.cssHeight-se)<.5&&Math.abs(N.cornerRadius-z)<.5||(he=N.cssWidth,se=N.cssHeight,z=N.cornerRadius,gt(J,{cssWidth:N.cssWidth,cssHeight:N.cssHeight,cornerRadius:N.cornerRadius}),v.style.setProperty("--mfx-radius",`${N.cornerRadius}px`),v.style.borderRadius=`${N.cornerRadius}px`,X(N),ae(N))}))});Y.observe(v);let Q=null,ce=()=>{let N=U.current;if(N&&Ia(N)){let J=C();X(J),ae(J)}Ee()},Ee=()=>{Q?.removeEventListener("change",ce),Q=typeof window.matchMedia=="function"?window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`):null,Q?.addEventListener("change",ce)};Ee();let Me=Wa(N=>{N&&U.current&&X(C())}),be=null;return typeof IntersectionObserver<"u"&&(be=new IntersectionObserver(N=>{let J=U.current;if(J)for(let re of N)Ba(J,re.isIntersecting)},{rootMargin:"64px"}),be.observe(v)),U.current&&H.current&&(Dt.set(U.current,{handles:H.current,themeRef:E}),Aa(U.current)),ja(),fs(),()=>{Qa(),Gr(L.current),L.current=null,Y.disconnect(),Q?.removeEventListener("change",ce),be?.disconnect(),Me(),me!==0&&cancelAnimationFrame(me);let N=U.current;N&&(Dt.delete(N),Fa(N),Oa(N)),U.current=null,H.current=null,_&&(_.innerHTML="")}},[F]),(0,W.useEffect)(()=>{let $=U.current;$&&gt($,{opacityMul:Math.max(0,Math.min(1,n)),glowGain:Math.max(0,i)})},[n,i,t]),(0,W.useEffect)(()=>{let $=U.current,v=b.current;if(!$||!v||!c||T!=="dark")return;$.onAfterFrame=ss;let _=c.flatMap(C=>{let k="current"in C?C:C.ref,j="current"in C?1:C.strength??1;return k.current?[{el:k.current,strength:j}]:[]});for(let{el:C,strength:k}of _)os(C,$,v,k);return()=>{$.onAfterFrame=void 0;for(let{el:C}of _)as(C)}},[c,T]),(0,W.useEffect)(()=>{let $=b.current,v=U.current;if(!$||!v)return;let _=ee(v.cssWidth,v.cssHeight);gt(v,{cornerRadius:_}),$.style.setProperty("--mfx-radius",`${_}px`),$.style.borderRadius=`${_}px`},[l,T,t,F]);let ne=(0,W.useMemo)(()=>({...x,"--mfx-strength":String(Math.min(1,Math.max(0,n))),opacity:V?1:0,visibility:V?"visible":"hidden",transition:V?"opacity 0.15s ease-out":"none"}),[x,n,V]);return R?(0,xe.jsxs)("div",{...m,ref:b,className:w?`metal-fx-root ${w}`:"metal-fx-root","data-variant":t,"data-shape":F,"data-theme":T,"data-paused":a?"true":void 0,"data-normalize":s?"true":"false",style:ne,children:[(0,xe.jsx)("canvas",{ref:A,className:"metal-fx-canvas",style:us}),(0,xe.jsx)("div",{className:"metal-fx-inner","aria-hidden":"true",style:ds}),(0,xe.jsx)("div",{ref:P,"aria-hidden":"true",style:{...hs,display:te?void 0:"none"}}),u?(0,xe.jsx)("div",{ref:B,"aria-hidden":"true",style:ms}):null,(0,xe.jsx)("div",{ref:q,className:"metal-fx-content",children:e})]}):(0,xe.jsx)("div",{...m,ref:b,className:w?`metal-fx-fallback ${w}`:"metal-fx-fallback","data-metal-fx-unsupported":"",style:{display:"inline-flex",...x},children:e})});Xt.displayName="MetalFx";function Ho(e,t,r,o){let n=getComputedStyle(r),i=t.getBoundingClientRect(),a=document.createRange();a.selectNodeContents(r);let l=a.getBoundingClientRect();a.detach(),e.save(),e.scale(o,o),e.font=`${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,e.textAlign="left",e.textBaseline="alphabetic";let s=r.textContent??"",c=e.measureText(s),d=c.fontBoundingBoxAscent??parseFloat(n.fontSize)*.9,u=c.fontBoundingBoxDescent??parseFloat(n.fontSize)*.2,h=l.left-i.left,f=l.top-i.top+(l.height-(d+u))/2+d;e.fillText(s,h,f),e.restore()}var Vo={offsetY:1,blur:.5,alpha:.9},zn=Object.freeze({metalOpacity:.62,shaderScale:2.8,glowGain:2.5,innerShadow:Vo});function gs(e,t,r,o){let n=window.devicePixelRatio||1,i=t.getBoundingClientRect(),a=Math.max(1,Math.round(i.width*n)),l=Math.max(1,Math.round(i.height*n)),s=document.createElement("canvas");s.width=a,s.height=l;let c=s.getContext("2d",{willReadFrequently:!0}),d=e.getContext("2d");if(!c||!d)return;c.fillStyle="#fff",Ho(c,t,r,n);let u=c.getImageData(0,0,a,l).data,h=a*l,f=new Float32Array(h);for(let m=0,S=3;m<h;m++,S+=4)f[m]=u[S]/255;let g=Math.max(1,Math.round(o.offsetY*n))*a,p=new Float32Array(h);for(let m=0;m<h;m++){let S=m>=g?f[m-g]:0;p[m]=Math.max(0,f[m]-S)}let y=pn(p,a,l,o.blur*n);e.width=a,e.height=l,e.style.width=`${i.width}px`,e.style.height=`${i.height}px`;let w=d.createImageData(a,l),x=w.data;for(let m=0,S=0;m<h;m++,S+=4)x[S]=255,x[S+1]=255,x[S+2]=255,x[S+3]=Math.round(Math.min(1,y[m]*f[m]*o.alpha)*255);d.putImageData(w,0,0)}var ro="mfx-bare-style",xs=".metal-fx-root[data-mfx-bare]{background:transparent!important}.metal-fx-root[data-mfx-bare]::before,.metal-fx-root[data-mfx-bare]::after{box-shadow:none!important}.metal-fx-root[data-mfx-bare] .metal-fx-inner{display:none!important}";function Wo({children:e,font:t,color:r,strength:o=1,theme:n,reflectionTargets:i,className:a,innerShadow:l=Vo,glow:s=!1,glowGain:c=zn.glowGain,metalOpacity:d=zn.metalOpacity,shaderScale:u=zn.shaderScale}){let h=(0,W.useRef)(null),f=(0,W.useRef)(null);(0,W.useEffect)(()=>{var y,w,x,m;if(!document.getElementById(ro)){let A=document.createElement("style");A.id=ro,A.textContent=xs,document.head.appendChild(A)}(y=h.current)==null||y.setAttribute("data-mfx-bare","");let S=(w=h.current)==null?void 0:w.querySelector("canvas.metal-fx-canvas");S&&(S.style.zIndex="6");let b=(m=(x=h.current)==null?void 0:x.querySelector(".metal-fx-glow-svg"))==null?void 0:m.parentElement;b&&(b.style.zIndex="7")},[]),(0,W.useEffect)(()=>{var y;let w=h.current,x=f.current;if(!w||!x||!l)return;let m=document.createElement("canvas");m.className="metal-fx-text-rim",m.setAttribute("aria-hidden","true"),m.style.cssText="position:absolute;left:0;top:0;pointer-events:none;z-index:8",w.appendChild(m);let S=()=>gs(m,w,x,l);S();let b=!0;(y=document.fonts)==null||y.ready.then(()=>{b&&S()});let A=new ResizeObserver(S);A.observe(w);let P=null,B=()=>{P?.removeEventListener("change",L),P=typeof window.matchMedia=="function"?window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`):null,P?.addEventListener("change",L)},L=()=>{b&&(S(),B())};return B(),()=>{b=!1,A.disconnect(),P?.removeEventListener("change",L),m.remove()}},[l]);let g=(0,W.useCallback)((y,w,x,m)=>{let S=h.current,b=f.current;S&&b&&Ho(y,S,b,m)},[]),p={font:t,color:r,letterSpacing:0,whiteSpace:"nowrap"};return(0,xe.jsx)(Xt,{ref:h,preset:"chromatic",theme:n,strength:o*d,glowGain:c,disableGlow:!s,mask:g,reflectionTargets:i,shaderScale:u,borderRadius:4,style:{background:"transparent",borderRadius:4},children:(0,xe.jsx)("span",{ref:f,className:a,style:p,"aria-label":e,children:e})})}var vt=55.556,er=45,oo=25,vs=26.667,ao=(er-vs)/2,io={position:"absolute",inset:0,pointerEvents:"none"},bs=(e,t)=>`inset 0px 0px ${8.333*e}px 0px rgba(255,255,255,${t}), inset 0px 0px ${8.333*e}px 0px rgba(255,255,255,${t}), inset 0px 0px 0px ${.833*e}px rgba(255,255,255,0.5), inset 0px ${.833*e}px 0px 0px rgba(255,255,255,0.78)`,It=Object.freeze({metalOpacity:.8,shaderScale:1.6,core:Object.freeze({r:46,blur:100,a:.94,size:49}),gradient:0,glow:.41});function Go({children:e="New",strength:t=1,theme:r,scale:o=1,reflectionTargets:n,metalOpacity:i=It.metalOpacity,shaderScale:a=It.shaderScale,core:l=It.core,gradient:s=It.gradient,glow:c=It.glow,textColor:d="#323232"}){let u=(0,W.useRef)(null),h=i,f=(0,W.useCallback)((g,p,y,w)=>{g.beginPath(),g.roundRect(0,0,p,y,vt*w),g.fill()},[]);return(0,xe.jsx)(Xt,{ref:u,preset:"chromatic",theme:r,strength:t*h,shaderScale:a,mask:f,glowMode:"ring",reflectionTargets:n,borderRadius:vt*o,style:{background:"#ffffff",borderRadius:vt*o},children:(0,xe.jsxs)("div",{style:{position:"relative",width:er*o,height:oo*o,borderRadius:vt*o},children:[(0,xe.jsx)("div",{"aria-hidden":"true",style:{...io,borderRadius:vt*o,background:`radial-gradient(ellipse ${l.size}% ${l.size}% at 50% 50%, rgba(255,255,255,1) ${l.r}%, rgba(255,255,255,0) ${Math.min(100,l.r+l.blur)}%)`,opacity:l.a}}),(0,xe.jsx)("div",{"aria-hidden":"true",style:{...io,borderRadius:vt*o,background:`linear-gradient(to bottom, rgba(255,255,255,${s}), rgba(255,255,255,0))`,boxShadow:bs(o,c)}}),(0,xe.jsx)("span",{style:{position:"relative",display:"flex",alignItems:"center",justifyContent:"center",boxSizing:"border-box",width:er*o,height:oo*o,paddingLeft:ao*o,paddingRight:ao*o,font:`600 ${12.222*o}px/1.4 Inter, sans-serif`,color:d,letterSpacing:0,whiteSpace:"nowrap"},"aria-label":e,children:e})]})})}var ws=Object.freeze({enabled:!0,applyTo:"ring",strength:.74,fadeInMs:200,fadeOutMs:350,smoothMs:140,reach:36,blob:13,liquidBlob:10,maxDisp:9,gain:.6,pressGain:.55,pullGain:.49,press:5,liquid:7.5,liquidReach:8,liquidStiffness:53,liquidDamping:9,stiffness:260,damping:13,mass:1,follow:.32,mapRes:2,smooth:.25}),ys={...ws};function qo(e,t=()=>ys){(0,W.useEffect)(()=>{let r=e.current;if(!r||typeof document>"u")return;let o=r.querySelector("canvas.metal-fx-canvas"),n=r.querySelector(".metal-fx-inner"),i=null,a=null,l=!1,s=!1,c=0,d=0,u=0,h=0,f=0,g=0,p=0,y=0,w=0,x=0,m=0,S=0,b=0,A=0,P=0,B=0,L=0,q=0,U=NaN,H=NaN,E=NaN,D=NaN,V=NaN,G=0,T=0,R=0,F=1,te=1,ee=(Z,O,oe)=>{let ge=Z-c,pe=O-d,_e=ge*ge+pe*pe,Oe=Math.exp(-_e/F),$e=Math.exp(-_e/te);oe.x=G*Oe+ge*R*$e,oe.y=T*Oe+pe*R*$e},ne={x:0,y:0},$=(Z,O,oe)=>{ee(Z,O,ne),oe.x=Z+ne.x,oe.y=O+ne.y},v="mfx-bend-style";if(!document.getElementById(v)){let Z=document.createElement("style");Z.id=v,Z.textContent=".metal-fx-root[data-mfx-bend]::before,.metal-fx-root[data-mfx-bend]::after{box-shadow:none!important}",document.head.appendChild(Z)}let _=!1,C=null,k=r.style.background,j=n?.style.visibility??"",X=Z=>{if(!Z||Z==="none")return null;let O=Z.match(/^(rgba?\([^)]*\)|#[0-9a-fA-F]+|[a-z]+)\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+(-?[\d.]+)px/);return O?{color:O[1],spread:Math.abs(parseFloat(O[5]))}:null},ie=Z=>{if(_||!o)return;let O=X(getComputedStyle(r,"::after").boxShadow),oe=n?X(getComputedStyle(n).boxShadow):null,ge=n&&parseFloat(getComputedStyle(n).inset)||0;C={fill:getComputedStyle(r).backgroundColor,rim:O&&O.spread>0?{inset:0,width:O.spread,color:O.color}:null,hairline:oe&&oe.spread>0?{inset:ge,width:oe.spread,color:oe.color}:null},r.style.background="transparent",r.setAttribute("data-mfx-bend",""),n&&(n.style.visibility="hidden"),_r(o,$,C,Z),_=!0},ae=()=>{!_||!o||(_r(o,null,null,0),r.style.background=k,r.removeAttribute("data-mfx-bend"),n&&(n.style.visibility=j),_=!1)},me=`mfx-bend-${Math.random().toString(36).slice(2,8)}`,he="http://www.w3.org/2000/svg",se=.75,z=document.createElementNS(he,"svg");z.setAttribute("aria-hidden","true"),z.style.cssText="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";let Y=document.createElementNS(he,"filter");Y.setAttribute("id",me),Y.setAttribute("x",`-${se*100}%`),Y.setAttribute("y",`-${se*100}%`),Y.setAttribute("width",`${(1+2*se)*100}%`),Y.setAttribute("height",`${(1+2*se)*100}%`),Y.setAttribute("color-interpolation-filters","sRGB");let Q=document.createElementNS(he,"feFlood");Q.setAttribute("flood-color","rgb(128,128,0)"),Q.setAttribute("flood-opacity","1"),Q.setAttribute("result","neutral");let ce=document.createElementNS(he,"feImage");ce.setAttribute("result","img"),ce.setAttribute("preserveAspectRatio","none");let Ee=document.createElementNS(he,"feComposite");Ee.setAttribute("in","img"),Ee.setAttribute("in2","neutral"),Ee.setAttribute("operator","over"),Ee.setAttribute("result","map");let Me=document.createElementNS(he,"feDisplacementMap");Me.setAttribute("in","SourceGraphic"),Me.setAttribute("in2","map"),Me.setAttribute("xChannelSelector","R"),Me.setAttribute("yChannelSelector","G"),Me.setAttribute("result","bent");let be=document.createElementNS(he,"feGaussianBlur");be.setAttribute("in","bent"),be.setAttribute("stdDeviation","0");for(let Z of[Q,ce,Ee,Me,be])Y.appendChild(Z);z.appendChild(Y),document.body.appendChild(z);let N=document.createElement("canvas"),J=N.getContext("2d",{alpha:!1,willReadFrequently:!0}),re=null,fe=null,st=4278222976,lt=!1,Yt=r.style.filter,De=()=>{lt&&(r.style.filter=Yt,lt=!1)},ct=(Z,O,oe,ge)=>{if(!J)return;let pe=Math.max(.25,Z.mapRes),_e=-O*se,Oe=-oe*se,$e=O*(1+2*se),Ie=oe*(1+2*se),Se=Math.max(2,Math.round($e*pe)),He=Math.max(2,Math.round(Ie*pe));(N.width!==Se||N.height!==He||!re||!fe)&&(N.width=Se,N.height=He,re=J.createImageData(Se,He),fe=new Uint32Array(re.data.buffer)),fe.fill(st);let ut=re.data,Ve=3*Math.max(Z.blob,Z.liquidBlob),Jt=Math.max(0,Math.floor((c-Ve-_e)*pe)),kt=Math.min(Se-1,Math.ceil((c+Ve-_e)*pe)),wn=Math.max(0,Math.floor((d-Ve-Oe)*pe)),yn=Math.min(He-1,Math.ceil((d+Ve-Oe)*pe)),Kt=255/ge;for(let We=wn;We<=yn;We++){let Ot=Oe+(We+.5)/pe,Je=(We*Se+Jt)*4;for(let dt=Jt;dt<=kt;dt++,Je+=4){let Zt=_e+(dt+.5)/pe;ee(Zt,Ot,ne);let Le=127.5-ne.x*Kt;Le=Le<0?0:Le>255?255:Le;let Ke=127.5-ne.y*Kt;Ke=Ke<0?0:Ke>255?255:Ke,ut[Je]=Le,ut[Je+1]=Ke}}J.putImageData(re,0,0),ce.setAttribute("x",_e.toFixed(2)),ce.setAttribute("y",Oe.toFixed(2)),ce.setAttribute("width",$e.toFixed(2)),ce.setAttribute("height",Ie.toFixed(2)),ce.setAttribute("href",N.toDataURL("image/png")),Me.setAttribute("scale",ge.toFixed(2)),be.setAttribute("stdDeviation",Math.max(0,Z.smooth).toFixed(3)),lt||(r.style.filter=`url(#${me})`,lt=!0)},Be=()=>{B===0&&(L=performance.now(),B=requestAnimationFrame(ar))},ar=Z=>{B=0;let O=t(),oe=Math.min(.032,Math.max(.001,(Z-L)/1e3));L=Z;let ge=r.getBoundingClientRect(),pe=ge.width,_e=ge.height,Oe=pe/2,$e=_e/2,Ie=0,Se=0;if(S=0,O.enabled&&i){let Ze=i.x-ge.left,Mn=i.y-ge.top,lr=Ze-Oe,cr=Mn-$e,Ge=Math.hypot(lr,cr),ur=Math.min(pe,_e)/2,dr=Math.max(pe,_e)/2+O.reach,na=s;s=Ge<dr;let _n=Math.max(0,1-Math.abs(Ge-ur)/Math.max(1,O.liquidReach));if(S=_n*_n*(3-2*_n),s){na||(c=Ze,d=Mn);let hr=1-Math.pow(1-Math.min(.999,O.follow),oe*60);c+=(Ze-c)*hr,d+=(Mn-d)*hr;let mr=1-Math.max(0,(Ge-(dr-O.reach))/O.reach);Ie=A*(O.gain/100)*mr,Se=P*(O.gain/100)*mr;let fr=Ge>.001?lr/Ge:0,pr=Ge>.001?cr/Ge:0,Sn=ur-Ge;if(Sn>0){let At=Sn*O.pressGain;Ie-=fr*At,Se-=pr*At}else{let At=-Sn,Rn=Math.max(0,1-At/Math.max(1,O.reach)),gr=At*O.pullGain*(Rn*Rn*(3-2*Rn));Ie+=fr*gr,Se+=pr*gr}let Cn=Math.hypot(Ie,Se);Cn>O.maxDisp&&(Ie*=O.maxDisp/Cn,Se*=O.maxDisp/Cn)}}else s=!1;A*=Math.exp(-oe*12),P*=Math.exp(-oe*12);let He=1-Math.exp(-(oe*1e3)/Math.max(1,O.smoothMs));w+=(Ie-w)*He,x+=(Se-x)*He;let ut=Math.max(.05,O.mass);f+=(-O.stiffness*(u-w)-O.damping*f)/ut*oe,g+=(-O.stiffness*(h-x)-O.damping*g)/ut*oe,u+=f*oe,h+=g*oe;let Ve=l&&s&&O.enabled?O.press:0,Jt=s&&O.enabled?O.liquid*(S+(l?.5:0)):0;m+=(Jt-m)*He,y+=(-O.liquidStiffness*(p-m)-O.liquidDamping*y)/ut*oe,p+=y*oe;let kt=s&&O.enabled?1:0,wn=Math.max(1,kt?O.fadeInMs:O.fadeOutMs)/3;b+=(kt-b)*(1-Math.exp(-(oe*1e3)/wn)),b<.002&&kt===0&&(b=0);let yn=Math.hypot(u,h),Kt=!s&&b===0&&yn<.05&&Math.hypot(f,g)<1&&Math.abs(p)<.05&&Ve===0;if(O.applyTo==="ring"?De():ae(),Kt){u=h=f=g=p=y=0,w=x=m=0,U=H=E=D=V=NaN,ae(),De();return}let We=Math.max(0,O.strength)*b,Ot=Oe-c,Je=$e-d,dt=Math.hypot(Ot,Je)||1;Ot/=dt,Je/=dt;let Zt=Math.max(.5,O.blob),Le=Math.max(.5,O.liquidBlob);F=2*Zt*Zt,te=2*Le*Le,G=(u+Ot*Ve)*We,T=(h+Je*Ve)*We,R=p/Le*We;let Ke=!(Math.abs(u-U)<.05&&Math.abs(h-H)<.05&&Math.abs(p-E)<.05&&Math.abs(c-D)<.05&&Math.abs(d-V)<.05),ta=Z-q>=1e3/60-.5;if(Ke&&ta)if(q=Z,U=u,H=h,E=p,D=c,V=d,O.applyTo==="ring"&&o){let Ze=Math.ceil((O.maxDisp+O.liquid*1.5)*Math.max(1,O.strength))+4;ie(Ze),La(o)}else{let Ze=Math.max(1,(O.maxDisp+O.liquid*1.5)*2*Math.max(1,O.strength));ct(O,pe,_e,Ze)}else O.applyTo==="ring"&&o&&!_&&ie(Math.ceil((O.maxDisp+O.liquid*1.5)*Math.max(1,O.strength))+4);B=requestAnimationFrame(ar)},ir=Z=>{let O=performance.now();if(a){let oe=Math.max(.004,(O-a.t)/1e3),ge=1-Math.exp(-oe/.04);A+=((Z.clientX-a.x)/oe-A)*ge,P+=((Z.clientY-a.y)/oe-P)*ge}a={x:Z.clientX,y:Z.clientY,t:O},i={x:Z.clientX,y:Z.clientY},Be()},jt=()=>{i=null,a=null,Be()},sr=()=>{l=!0,Be()},Qt=()=>{l=!1,Be()};return document.addEventListener("pointermove",ir,{passive:!0}),document.addEventListener("pointerleave",jt),window.addEventListener("blur",jt),r.addEventListener("pointerdown",sr),document.addEventListener("pointerup",Qt),document.addEventListener("pointercancel",Qt),()=>{B!==0&&cancelAnimationFrame(B),document.removeEventListener("pointermove",ir),document.removeEventListener("pointerleave",jt),window.removeEventListener("blur",jt),r.removeEventListener("pointerdown",sr),document.removeEventListener("pointerup",Qt),document.removeEventListener("pointercancel",Qt),ae(),De(),z.parentNode&&z.parentNode.removeChild(z)}},[e,t])}var Qo=we(ht(),1),le=we(mt(),1),Jo=we(ht(),1),Ko=we(ra(),1);var xn=new Map;function Xo(e,t,r={}){let o={...r},n=!1,i=1,a=e.ownerDocument,l=a.defaultView,s=a.createElement("div");s.dataset.motionSurface="",s.style.cssText="display:block;position:relative;width:100%;min-width:0;overflow:hidden;isolation:isolate;",e.appendChild(s);let c=s.attachShadow({mode:"open"}),d=a.createElement("style");d.textContent=":host{display:block}[hidden]{display:none!important}*{box-sizing:border-box}.motion-frame{position:relative;transform-origin:top left;overflow:hidden}.motion-body{position:relative;width:100%;min-height:100%;margin:0}.motion-body>.leibox-otp.otp-stage{height:var(--motion-height)}.motion-body>.leibox-share.share-stage{min-height:var(--motion-height)}:host([data-reduced-motion=true]) *{animation-duration:0s!important;animation-iteration-count:1!important;transition-duration:0s!important}"+t.css.replace(/(^|[,\s}>+~])(?:html|body)(?=[\s,{.#:[>])/g,"$1.motion-body").replace(/:root\b/g,".motion-body").replace(/100(?:s|d|l)?vh/g,"var(--motion-height)").replace(/position\s*:\s*fixed/g,"position:absolute");let u=a.createElement("div");u.className="motion-frame";let h=a.createElement("div");h.className="motion-body",h.innerHTML=t.markup,u.appendChild(h),c.append(d,u);let f=new Set,g=new Set,p=!1,y=new Set,w=new Set,x=new Set,m=[];for(let v of t.css.matchAll(/@font-face\s*\{([^}]+)\}/g)){let _=v[1].match(/font-family:\s*["']?([^;"']+)/)?.[1]?.trim(),C=v[1].match(/src:\s*(url\([^)]*\))/)?.[1];if(!_||!C)continue;let k=`${_}:${C}`,j=xn.get(k);if(!j){let X=new FontFace(_,C,{weight:"100 900"});a.fonts.add(X),X.load().catch(()=>{}),j={face:X,users:0},xn.set(k,j)}j.users++,m.push(()=>{let X=xn.get(k);X&&--X.users===0&&(a.fonts.delete(X.face),xn.delete(k))})}let S=[],b=[],A=(v,_,C,k)=>{v.addEventListener(_,C,k),b.push({target:v,type:_,listener:C,options:k})},P=v=>{if(n)return 0;if(a.hidden||p&&V())return g.add(v),0;let _=l.requestAnimationFrame(C=>{f.delete(_),p=!0,n||v(C)});return f.add(_),_},B=v=>{l.cancelAnimationFrame(v),f.delete(v)},L=(v,_)=>{let C=l.setTimeout(()=>{y.delete(C),n||v()},_);return y.add(C),C},q=(v,_)=>{let C=l.setInterval(()=>{n||v()},_);return w.add(C),C},U=v=>{l.clearTimeout(v),y.delete(v)},H=v=>{l.clearInterval(v),w.delete(v)},E=v=>v==="body"||v==="html"?h:c.querySelector(v),D=new Proxy(a,{get(v,_){if(_==="body"||_==="documentElement")return h;if(_==="activeElement")return c.activeElement;if(_==="getElementById")return k=>c.getElementById(k);if(_==="querySelector")return E;if(_==="querySelectorAll")return k=>c.querySelectorAll(k);if(_==="addEventListener")return(k,j,X)=>{k==="DOMContentLoaded"?S.push(j):A(a,k,j,X)};if(_==="removeEventListener")return a.removeEventListener.bind(a);let C=Reflect.get(v,_,v);return typeof C=="function"?C.bind(v):C}}),V=()=>o.reducedMotion??l.matchMedia("(prefers-reduced-motion: reduce)").matches,G=()=>{if(!a.hidden&&!V()){let v=[...g];g.clear(),v.forEach(P)}};A(a,"visibilitychange",G);let T=v=>{let _=l.matchMedia(v);return new Proxy(_,{get(C,k){if(k==="matches"&&v.includes("prefers-reduced-motion"))return V();if(k==="addEventListener")return(X,ie)=>A(_,X,ie);let j=Reflect.get(C,k,C);return typeof j=="function"?j.bind(C):j}})},R=new Proxy(l,{get(v,_){if(_==="document")return D;if(_==="innerWidth")return u.offsetWidth;if(_==="innerHeight")return t.height;if(_==="requestAnimationFrame")return P;if(_==="cancelAnimationFrame")return B;if(_==="setTimeout")return L;if(_==="clearTimeout")return U;if(_==="setInterval")return q;if(_==="clearInterval")return H;if(_==="matchMedia")return T;if(_==="addEventListener")return(k,j,X)=>A(l,k,j,X);let C=Reflect.get(v,_,v);return typeof C=="function"?C.bind(v):C}}),F=()=>{let v=s.clientWidth||t.width;i=t.responsive?1:Math.min(1,v/t.width);let _=o.height??t.height;s.style.setProperty("--motion-height",`${_}px`),u.style.width=`${t.responsive?v:Math.max(t.width,v)}px`,u.style.height=t.responsive?"auto":`${_}px`,u.style.minHeight=t.responsive?`${_}px`:"0",u.style.transform=`scale(${i})`,h.style.minHeight=`${_}px`,s.style.height=t.responsive?"auto":`${_*i}px`,s.dataset.reducedMotion=String(V())},te=new l.ResizeObserver(F);te.observe(s),F();let ee=class extends l.ResizeObserver{constructor(v){super(v),x.add(this)}},ne=class extends l.IntersectionObserver{constructor(v,_){super(v,_),x.add(this)}},$={element:s,root:c,update(v){n||(o={...o,...v},F(),G())},destroy(){n||(n=!0,f.forEach(v=>l.cancelAnimationFrame(v)),y.forEach(v=>l.clearTimeout(v)),w.forEach(v=>l.clearInterval(v)),te.disconnect(),x.forEach(v=>v.disconnect()),b.forEach(({target:v,type:_,listener:C,options:k})=>v.removeEventListener(_,C,k)),m.reverse().forEach(v=>v()),c.querySelectorAll("dialog[open]").forEach(v=>v.close()),s.remove(),f.clear(),g.clear(),y.clear(),w.clear())}};return{...$,controller:$,body:h,frame:u,document:D,window:R,on:A,reduced:V,requestAnimationFrame:P,cancelAnimationFrame:B,setTimeout:L,clearTimeout:U,setInterval:q,clearInterval:H,ResizeObserver:ee,IntersectionObserver:ne,matchMedia:T,addCleanup(v){m.push(v)},ready(){S.splice(0).forEach(v=>{let _=new Event("DOMContentLoaded");typeof v=="function"?v.call(D,_):v.handleEvent(_)})},point(v){let _=u.getBoundingClientRect();return{x:(v.clientX-_.x)/i,y:(v.clientY-_.y)/i}},rect(v){let _=v.getBoundingClientRect(),C=u.getBoundingClientRect();return{x:(_.x-C.x)/i,y:(_.y-C.y)/i,left:(_.left-C.left)/i,top:(_.top-C.top)/i,right:(_.right-C.left)/i,bottom:(_.bottom-C.top)/i,width:_.width/i,height:_.height/i}}}}var bn=we(mt(),1);function Yo({label:e,value:t,items:r,onChange:o,disabled:n=!1}){let i=(0,jo.useId)();return(0,ye.jsxs)("fieldset",{className:"library-field",disabled:n,children:[(0,ye.jsx)("legend",{children:e}),(0,ye.jsx)("div",{className:"library-segments",children:r.map(([a,l])=>(0,ye.jsxs)("label",{children:[(0,ye.jsx)("input",{type:"radio",name:i,value:a,checked:a===t,onChange:()=>o(a)}),(0,ye.jsx)("span",{children:l})]},a))})]})}function Ms({label:e,value:t,min:r=0,max:o=100,step:n=1,display:i=t,onChange:a,disabled:l=!1}){return(0,ye.jsxs)("label",{className:"library-field library-range",children:[(0,ye.jsx)("span",{children:e}),(0,ye.jsxs)("span",{className:"library-range-row",children:[(0,ye.jsx)("input",{"aria-label":e,type:"range",value:t,min:r,max:o,step:n,disabled:l,onChange:s=>a(s.target.valueAsNumber)}),(0,ye.jsx)("span",{className:"library-range-value","aria-hidden":"true",children:i})]})]})}function vn(e,t){let[r,o]=(0,Qo.useState)({option:e,value:e??t}),n=!Object.is(e,r.option),i=n?e??t:r.value;return n&&o({option:e,value:i}),[i,a=>o({option:e,value:a})]}var _s={chromatic:["Chromatic","\u8679\u5F69"],silver:["Silver","\u94F6\u8272"],gold:["Gold","\u91D1\u8272"]},Ss=(0,Fe.memo)(function({target:t}){return qo(t),null});function Cs({reducedMotion:e,preview:t,locale:r,options:o={}}){let n=r==="zh",{preset:i,variant:a,strength:l,paused:s,theme:c="light"}=o,[d,u]=vn(i,"chromatic"),[h,f]=vn(a,"circle"),[g,p]=vn(l,1),[y,w]=vn(s,!1),[x,m]=(0,Fe.useState)(!1),S=(0,Fe.useRef)(null),b=(0,Fe.useRef)(null),A=(0,Fe.useMemo)(()=>[{ref:b,strength:.3}],[]),P=e||y,B=c==="dark",L=h==="circle",q=(0,Fe.useMemo)(()=>tr(),[]),U=n?"\u4FE1\u53F7":"Signal",H=x?n?"\u5DF2\u542F\u52A8":"Armed":n?"\u5F85\u673A":"Idle",E=x?n?"\u5173\u95ED\u4FE1\u53F7":"Disarm signal":n?"\u542F\u52A8\u4FE1\u53F7":"Arm signal",D=B?"#e0e1ec":"#30333d",V=B?"#242734":"#fff",G="650 38px/1.08 system-ui, sans-serif";return(0,le.jsxs)(le.Fragment,{children:[(0,le.jsx)("div",{className:"library-visual",style:{overflow:"clip"},children:(0,le.jsxs)("div",{ref:b,style:{width:"min(326px, 100%)",padding:"23px 20px 23px",borderRadius:25,display:"grid",gap:22,color:D,boxSizing:"border-box",background:B?"#252735":"#f5f5f5"},children:[(0,le.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,minHeight:41},children:[P?(0,le.jsx)("span",{style:{font:G},children:U}):(0,le.jsx)(Wo,{font:G,color:D,theme:c,strength:g,children:U}),(0,le.jsx)("div",{"aria-live":"polite",style:{lineHeight:1},children:P?(0,le.jsx)("span",{style:{padding:"5px 9px",borderRadius:999,background:B?"#404656":"#d5dbe6",color:D,fontSize:11},children:H}):(0,le.jsx)(Go,{theme:c,strength:g,scale:1.14,children:H})})]}),(0,le.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:16,minHeight:58,paddingTop:8},children:[(0,le.jsx)("div",{"aria-hidden":"true",style:{display:"flex",height:32,alignItems:"center",gap:3,minWidth:44},children:[12,20,29,17,11].map((T,R)=>(0,le.jsx)("span",{style:{display:"block",height:x?T:5,width:4,borderRadius:4,background:x?B?"#8ad2b6":"#24775c":B?"#737c91":"#7d8798",transition:e?"none":"height .16s ease-out"}},R))}),(0,le.jsx)(Xt,{ref:S,preset:d,variant:h,theme:c,paused:P,strength:g,normalizeHostStyles:!1,reflectionTargets:A,innerShadow:!0,ringCssPx:L?2.5:2,style:{backgroundColor:V},children:(0,le.jsx)("button",{type:"button","aria-label":E,"aria-pressed":x,onClick:()=>m(!x),style:{minWidth:L?54:110,minHeight:48,height:L?54:48,padding:L?0:"0 13px",borderRadius:30,border:q?0:`1px solid ${B?"#52586b":"#a7afc1"}`,background:q?"transparent":V,color:D,font:"650 13px/1 system-ui, sans-serif",cursor:"pointer"},children:L?(0,le.jsx)("span",{"aria-hidden":"true",style:{display:"inline-block",width:11,height:11,borderRadius:"50%",border:`2px solid ${x?B?"#8ad2b6":"#24775c":B?"#ced2e0":"#758098"}`,background:x?B?"#8ad2b6":"#24775c":"transparent"}}):E})}),q&&L&&!P&&!t&&(0,le.jsx)(Ss,{target:S})]})]})}),(0,le.jsxs)("div",{className:"library-controls",children:[(0,le.jsx)(Yo,{label:n?"\u91D1\u5C5E\u6750\u8D28":"Finish",value:d,onChange:u,items:Object.entries(_s).map(([T,R])=>[T,R[Number(n)]])}),(0,le.jsx)(Yo,{label:n?"\u5F62\u72B6":"Shape",value:h,onChange:f,items:[["circle",n?"\u5706\u5F62":"Circle"],["button",n?"\u80F6\u56CA":"Pill"]]}),(0,le.jsx)(Ms,{label:n?"\u53CD\u5149\u5F3A\u5EA6":"Intensity",min:0,max:1,step:.05,value:g,display:Math.round(g*100)+"%",onChange:p}),(0,le.jsx)("button",{type:"button","aria-pressed":y,onClick:()=>w(!y),children:y?n?"\u6062\u590D\u52A8\u6548":"Resume motion":n?"\u6682\u505C\u52A8\u6548":"Pause motion"})]})]})}var Rs={"liquid-metal":["metal-fx-styles","mfx-bare-style","mfx-bend-style"]};function Es({Scene:e,options:t,reducedMotion:r,preview:o,onReady:n}){let i=t.locale??"en";return(0,Jo.useEffect)(()=>{n?.()},[n]),(0,bn.jsx)("div",{className:"library-demo",lang:i,"data-preview":o,"data-controls":t.showControls!==!1,"data-reduced":r,children:(0,bn.jsx)(e,{options:t,reducedMotion:r,preview:o,locale:i})})}function Ts(e,t,r,o={}){let{Scene:n,slug:i,width:a,height:l,css:s}=r,{preview:c=!1,onReady:d}=o,u={...t},h=!1,f=Xo(e,{markup:"",css:s,width:a,height:l,responsive:!0},u),g=(0,Ko.createRoot)(f.body),p=e.ownerDocument,y=p.defaultView.matchMedia("(prefers-reduced-motion: reduce)"),w=()=>g.render((0,bn.jsx)(Es,{Scene:n,options:u,reducedMotion:f.reduced()||p.hidden,preview:c,onReady:d})),x=Rs[i];if(x){let m=()=>{for(let b of x){let A=p.getElementById(b);A&&!f.root.getElementById(b)&&f.root.append(A.cloneNode(!0))}},S=new p.defaultView.MutationObserver(m);S.observe(p.head,{childList:!0}),f.addCleanup(()=>S.disconnect()),m()}return f.on(y,"change",w),f.on(p,"visibilitychange",w),w(),{...f.controller,update(m){h||(u={...u,...m},f.controller.update(m),w())},destroy(){h||(h=!0,f.controller.destroy(),queueMicrotask(()=>g.unmount()))}}}var ks={slug:"liquid-metal",width:820,height:440,css:`.library-demo {\r
  display: flex;\r
  flex-direction: column;\r
  justify-content: center;\r
  align-items: center;\r
  gap: 18px;\r
  padding: 20px 16px;\r
  min-height: var(--motion-height);\r
  background: #fff;\r
  color: #111;\r
  color-scheme: light;\r
  font: 14px/1.4 system-ui, sans-serif;\r
}\r
\r
.library-visual {\r
  display: grid;\r
  place-items: center;\r
  width: 100%;\r
  min-width: 0;\r
  flex: 1;\r
}\r
\r
.library-demo[data-preview=true] .library-controls,\r
.library-demo[data-controls=false] .library-controls {\r
  display: none;\r
}\r
\r
.library-controls {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: flex-start;\r
  align-items: end;\r
  gap: 12px 18px;\r
  width: min(100%, 560px);\r
  margin: 0;\r
  padding-top: 12px;\r
  border-top: 1px solid #ededed;\r
}\r
\r
.library-field {\r
  display: grid;\r
  min-width: 0;\r
  max-width: 100%;\r
  gap: 5px;\r
  padding: 0;\r
  margin: 0;\r
  border: 0;\r
  color: #646464;\r
  font: 500 12px/1.35 system-ui, sans-serif;\r
}\r
\r
.library-field legend { margin-bottom: 5px; padding: 0; }\r
.library-segments {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 3px;\r
}\r
.library-segments label { position: relative; display: grid; cursor: pointer; }\r
.library-segments input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; margin: 0; cursor: inherit; }\r
.library-segments span,\r
.library-controls > button,\r
.library-select-trigger {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  min-height: 32px;\r
  max-width: 100%;\r
  padding: 4px 8px;\r
  border: 0;\r
  border-radius: 6px;\r
  background: #f4f4f4;\r
  color: #111;\r
  font: 500 13px/1.35 system-ui, sans-serif;\r
}\r
.library-segments input:checked + span,\r
.library-controls > button[aria-pressed=true] { background: #111; color: #fff; }\r
.library-segments input:disabled + span { opacity: .55; }\r
.library-segments label:has(:disabled) { cursor: default; }\r
.library-controls > button, .library-select-trigger { cursor: pointer; }\r
.library-controls :is(button, input):disabled { cursor: default; }\r
.library-controls > button:disabled, .library-select-trigger:disabled { opacity: .55; }\r
.library-select-trigger {\r
  justify-content: space-between;\r
  gap: 10px;\r
  min-width: 88px;\r
  background: #fff;\r
  box-shadow: inset 0 0 0 1px #e5e5e5;\r
}\r
.library-select-trigger svg, .library-select-item svg { display: block; }\r
.library-select-positioner { z-index: 8; }\r
.library-select-popup {\r
  min-width: var(--anchor-width);\r
  max-height: min(248px, var(--available-height));\r
  overflow-y: auto;\r
  overscroll-behavior: contain;\r
  outline: none;\r
  padding: 4px;\r
  border-radius: 9px;\r
  background: #fff;\r
  box-shadow: 0 4px 16px #0002;\r
  color: #111;\r
  font: 500 13px/1.35 system-ui, sans-serif;\r
}\r
.library-select-item {\r
  display: flex;\r
  justify-content: space-between;\r
  align-items: center;\r
  gap: 12px;\r
  min-height: 32px;\r
  padding: 4px 8px;\r
  border-radius: 5px;\r
  cursor: pointer;\r
  outline: none;\r
}\r
.library-select-item[data-highlighted], .library-select-trigger[data-popup-open] { background: #f4f4f4; }\r
.library-range-row { display: flex; align-items: center; gap: 6px; }\r
.library-range-value { min-width: 3ch; color: #111; font-variant-numeric: tabular-nums; }\r
.library-controls input[type=range] { width: 86px; min-height: 32px; margin: 0; accent-color: #111; }\r
.library-demo :is(button, input):focus-visible,\r
.library-segments input:focus-visible + span {\r
  outline: 2px solid #2563eb;\r
  outline-offset: 2px;\r
}\r
.library-demo[data-reduced=true] :is(.library-visual, .library-visual *) {\r
  animation-play-state: paused !important;\r
  transition-duration: 0s !important;\r
}\r
\r
@media (max-width: 360px) {\r
  .library-demo { padding: 12px; gap: 12px; }\r
  .library-controls { gap: 8px 12px; }\r
}\r
`,Scene:Cs};function Zo(e,t={}){return Ts(e,t,ks)}var ea=we(mt(),1);function Us({options:e,className:t}){let r=(0,Tt.useRef)(null),o=(0,Tt.useRef)(null);return(0,Tt.useEffect)(()=>{let n=Zo(r.current,e);return o.current=n,()=>{n.destroy(),o.current=null}},[]),(0,Tt.useEffect)(()=>{o.current?.update(e??{})},[e]),(0,ea.jsx)("div",{ref:r,className:t,"data-motion-component":"liquid-metal"})}export{Us as LiquidMetal};
/*!
metal-fx@2.0.11 · Jakub Antalik · https://libraries.dev/metal

MIT License

Copyright (c) 2026 Jakub Antalik

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


metal-fx
Copyright (c) Jakub Antalik

This product includes software developed by Paper Design, Inc.

  Paper Shaders (https://github.com/paper-design/shaders)
  Copyright (c) Paper Design, Inc.
  Licensed under the Apache License, Version 2.0
  http://www.apache.org/licenses/LICENSE-2.0

Specifically:

  * The `liquidMetal` fragment shader is consumed unmodified at build time
    from the `@paper-design/shaders` npm package and inlined into the
    distributed bundle. See src/engine/shaders.ts.

  * The sizing vertex shader in src/engine/shaders.ts (`VERT_SHADER_SRC`) is
    copied verbatim from `packages/shaders/src/vertex-shader.ts` @ 0.0.80.
    It is vendored rather than imported because the package exposes it only
    through `ShaderMount`, which owns its own canvas and animation loop.

No changes were made to either shader's source.


                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
