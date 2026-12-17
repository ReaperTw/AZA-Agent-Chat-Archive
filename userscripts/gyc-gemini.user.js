// ==UserScript==
// @name         GYC - Gemini
// @namespace    https://github.com/ReaperTw/AZA-Agent-Chat-Archive
// @version      1.5.4
// @description  將 Gemini 目前對話匯出為 Markdown，支援綜合、API 與頁面匯出。
// @updateURL    https://raw.githubusercontent.com/ReaperTw/AZA-Agent-Chat-Archive/main/userscripts/gyc-gemini.user.js
// @downloadURL  https://raw.githubusercontent.com/ReaperTw/AZA-Agent-Chat-Archive/main/userscripts/gyc-gemini.user.js
// @match        https://gemini.google.com/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function () {
'use strict';
    // Vendored marked 12.0.2; MIT license:
    // # License information
    // 
    // ## Contribution License Agreement
    // 
    // If you contribute code to this project, you are implicitly allowing your code
    // to be distributed under the MIT license. You are also implicitly verifying that
    // all code is your original work. `</legalese>`
    // 
    // ## Marked
    // 
    // Copyright (c) 2018+, MarkedJS (https://github.com/markedjs/)
    // Copyright (c) 2011-2018, Christopher Jeffrey (https://github.com/chjj/)
    // 
    // Permission is hereby granted, free of charge, to any person obtaining a copy
    // of this software and associated documentation files (the "Software"), to deal
    // in the Software without restriction, including without limitation the rights
    // to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    // copies of the Software, and to permit persons to whom the Software is
    // furnished to do so, subject to the following conditions:
    // 
    // The above copyright notice and this permission notice shall be included in
    // all copies or substantial portions of the Software.
    // 
    // THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    // IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    // FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    // AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    // LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    // OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
    // THE SOFTWARE.
    // 
    // ## Markdown
    // 
    // Copyright © 2004, John Gruber
    // http://daringfireball.net/
    // All rights reserved.
    // 
    // Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:
    // 
    // * Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
    // * Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.
    // * Neither the name “Markdown” nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.
    // 
    // This software is provided by the copyright holders and contributors “as is” and any express or implied warranties, including, but not limited to, the implied warranties of merchantability and fitness for a particular purpose are disclaimed. In no event shall the copyright owner or contributors be liable for any direct, indirect, incidental, special, exemplary, or consequential damages (including, but not limited to, procurement of substitute goods or services; loss of use, data, or profits; or business interruption) however caused and on any theory of liability, whether in contract, strict liability, or tort (including negligence or otherwise) arising in any way out of the use of this software, even if advised of the possibility of such damage.
    const markdown = (() => {
        const exports = {}; const module = { exports };
        /**
         * marked v12.0.2 - a markdown parser
         * Copyright (c) 2011-2024, Christopher Jeffrey. (MIT Licensed)
         * https://github.com/markedjs/marked
         */
        !function(e,t){"object"==typeof exports&&"undefined"!=typeof module?t(exports):"function"==typeof define&&define.amd?define(["exports"],t):t((e="undefined"!=typeof globalThis?globalThis:e||self).marked={})}(this,(function(e){"use strict";function t(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}function n(t){e.defaults=t}e.defaults={async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null};const s=/[&<>"']/,r=new RegExp(s.source,"g"),i=/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,l=new RegExp(i.source,"g"),o={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},a=e=>o[e];function c(e,t){if(t){if(s.test(e))return e.replace(r,a)}else if(i.test(e))return e.replace(l,a);return e}const h=/&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/gi;function p(e){return e.replace(h,((e,t)=>"colon"===(t=t.toLowerCase())?":":"#"===t.charAt(0)?"x"===t.charAt(1)?String.fromCharCode(parseInt(t.substring(2),16)):String.fromCharCode(+t.substring(1)):""))}const u=/(^|[^\[])\^/g;function k(e,t){let n="string"==typeof e?e:e.source;t=t||"";const s={replace:(e,t)=>{let r="string"==typeof t?t:t.source;return r=r.replace(u,"$1"),n=n.replace(e,r),s},getRegex:()=>new RegExp(n,t)};return s}function g(e){try{e=encodeURI(e).replace(/%25/g,"%")}catch(e){return null}return e}const f={exec:()=>null};function d(e,t){const n=e.replace(/\|/g,((e,t,n)=>{let s=!1,r=t;for(;--r>=0&&"\\"===n[r];)s=!s;return s?"|":" |"})).split(/ \|/);let s=0;if(n[0].trim()||n.shift(),n.length>0&&!n[n.length-1].trim()&&n.pop(),t)if(n.length>t)n.splice(t);else for(;n.length<t;)n.push("");for(;s<n.length;s++)n[s]=n[s].trim().replace(/\\\|/g,"|");return n}function x(e,t,n){const s=e.length;if(0===s)return"";let r=0;for(;r<s;){const i=e.charAt(s-r-1);if(i!==t||n){if(i===t||!n)break;r++}else r++}return e.slice(0,s-r)}function b(e,t,n,s){const r=t.href,i=t.title?c(t.title):null,l=e[1].replace(/\\([\[\]])/g,"$1");if("!"!==e[0].charAt(0)){s.state.inLink=!0;const e={type:"link",raw:n,href:r,title:i,text:l,tokens:s.inlineTokens(l)};return s.state.inLink=!1,e}return{type:"image",raw:n,href:r,title:i,text:c(l)}}class w{options;rules;lexer;constructor(t){this.options=t||e.defaults}space(e){const t=this.rules.block.newline.exec(e);if(t&&t[0].length>0)return{type:"space",raw:t[0]}}code(e){const t=this.rules.block.code.exec(e);if(t){const e=t[0].replace(/^ {1,4}/gm,"");return{type:"code",raw:t[0],codeBlockStyle:"indented",text:this.options.pedantic?e:x(e,"\n")}}}fences(e){const t=this.rules.block.fences.exec(e);if(t){const e=t[0],n=function(e,t){const n=e.match(/^(\s+)(?:```)/);if(null===n)return t;const s=n[1];return t.split("\n").map((e=>{const t=e.match(/^\s+/);if(null===t)return e;const[n]=t;return n.length>=s.length?e.slice(s.length):e})).join("\n")}(e,t[3]||"");return{type:"code",raw:e,lang:t[2]?t[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):t[2],text:n}}}heading(e){const t=this.rules.block.heading.exec(e);if(t){let e=t[2].trim();if(/#$/.test(e)){const t=x(e,"#");this.options.pedantic?e=t.trim():t&&!/ $/.test(t)||(e=t.trim())}return{type:"heading",raw:t[0],depth:t[1].length,text:e,tokens:this.lexer.inline(e)}}}hr(e){const t=this.rules.block.hr.exec(e);if(t)return{type:"hr",raw:t[0]}}blockquote(e){const t=this.rules.block.blockquote.exec(e);if(t){let e=t[0].replace(/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,"\n    $1");e=x(e.replace(/^ *>[ \t]?/gm,""),"\n");const n=this.lexer.state.top;this.lexer.state.top=!0;const s=this.lexer.blockTokens(e);return this.lexer.state.top=n,{type:"blockquote",raw:t[0],tokens:s,text:e}}}list(e){let t=this.rules.block.list.exec(e);if(t){let n=t[1].trim();const s=n.length>1,r={type:"list",raw:"",ordered:s,start:s?+n.slice(0,-1):"",loose:!1,items:[]};n=s?`\\d{1,9}\\${n.slice(-1)}`:`\\${n}`,this.options.pedantic&&(n=s?n:"[*+-]");const i=new RegExp(`^( {0,3}${n})((?:[\t ][^\\n]*)?(?:\\n|$))`);let l="",o="",a=!1;for(;e;){let n=!1;if(!(t=i.exec(e)))break;if(this.rules.block.hr.test(e))break;l=t[0],e=e.substring(l.length);let s=t[2].split("\n",1)[0].replace(/^\t+/,(e=>" ".repeat(3*e.length))),c=e.split("\n",1)[0],h=0;this.options.pedantic?(h=2,o=s.trimStart()):(h=t[2].search(/[^ ]/),h=h>4?1:h,o=s.slice(h),h+=t[1].length);let p=!1;if(!s&&/^ *$/.test(c)&&(l+=c+"\n",e=e.substring(c.length+1),n=!0),!n){const t=new RegExp(`^ {0,${Math.min(3,h-1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ \t][^\\n]*)?(?:\\n|$))`),n=new RegExp(`^ {0,${Math.min(3,h-1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),r=new RegExp(`^ {0,${Math.min(3,h-1)}}(?:\`\`\`|~~~)`),i=new RegExp(`^ {0,${Math.min(3,h-1)}}#`);for(;e;){const a=e.split("\n",1)[0];if(c=a,this.options.pedantic&&(c=c.replace(/^ {1,4}(?=( {4})*[^ ])/g,"  ")),r.test(c))break;if(i.test(c))break;if(t.test(c))break;if(n.test(e))break;if(c.search(/[^ ]/)>=h||!c.trim())o+="\n"+c.slice(h);else{if(p)break;if(s.search(/[^ ]/)>=4)break;if(r.test(s))break;if(i.test(s))break;if(n.test(s))break;o+="\n"+c}p||c.trim()||(p=!0),l+=a+"\n",e=e.substring(a.length+1),s=c.slice(h)}}r.loose||(a?r.loose=!0:/\n *\n *$/.test(l)&&(a=!0));let u,k=null;this.options.gfm&&(k=/^\[[ xX]\] /.exec(o),k&&(u="[ ] "!==k[0],o=o.replace(/^\[[ xX]\] +/,""))),r.items.push({type:"list_item",raw:l,task:!!k,checked:u,loose:!1,text:o,tokens:[]}),r.raw+=l}r.items[r.items.length-1].raw=l.trimEnd(),r.items[r.items.length-1].text=o.trimEnd(),r.raw=r.raw.trimEnd();for(let e=0;e<r.items.length;e++)if(this.lexer.state.top=!1,r.items[e].tokens=this.lexer.blockTokens(r.items[e].text,[]),!r.loose){const t=r.items[e].tokens.filter((e=>"space"===e.type)),n=t.length>0&&t.some((e=>/\n.*\n/.test(e.raw)));r.loose=n}if(r.loose)for(let e=0;e<r.items.length;e++)r.items[e].loose=!0;return r}}html(e){const t=this.rules.block.html.exec(e);if(t){return{type:"html",block:!0,raw:t[0],pre:"pre"===t[1]||"script"===t[1]||"style"===t[1],text:t[0]}}}def(e){const t=this.rules.block.def.exec(e);if(t){const e=t[1].toLowerCase().replace(/\s+/g," "),n=t[2]?t[2].replace(/^<(.*)>$/,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",s=t[3]?t[3].substring(1,t[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):t[3];return{type:"def",tag:e,raw:t[0],href:n,title:s}}}table(e){const t=this.rules.block.table.exec(e);if(!t)return;if(!/[:|]/.test(t[2]))return;const n=d(t[1]),s=t[2].replace(/^\||\| *$/g,"").split("|"),r=t[3]&&t[3].trim()?t[3].replace(/\n[ \t]*$/,"").split("\n"):[],i={type:"table",raw:t[0],header:[],align:[],rows:[]};if(n.length===s.length){for(const e of s)/^ *-+: *$/.test(e)?i.align.push("right"):/^ *:-+: *$/.test(e)?i.align.push("center"):/^ *:-+ *$/.test(e)?i.align.push("left"):i.align.push(null);for(const e of n)i.header.push({text:e,tokens:this.lexer.inline(e)});for(const e of r)i.rows.push(d(e,i.header.length).map((e=>({text:e,tokens:this.lexer.inline(e)}))));return i}}lheading(e){const t=this.rules.block.lheading.exec(e);if(t)return{type:"heading",raw:t[0],depth:"="===t[2].charAt(0)?1:2,text:t[1],tokens:this.lexer.inline(t[1])}}paragraph(e){const t=this.rules.block.paragraph.exec(e);if(t){const e="\n"===t[1].charAt(t[1].length-1)?t[1].slice(0,-1):t[1];return{type:"paragraph",raw:t[0],text:e,tokens:this.lexer.inline(e)}}}text(e){const t=this.rules.block.text.exec(e);if(t)return{type:"text",raw:t[0],text:t[0],tokens:this.lexer.inline(t[0])}}escape(e){const t=this.rules.inline.escape.exec(e);if(t)return{type:"escape",raw:t[0],text:c(t[1])}}tag(e){const t=this.rules.inline.tag.exec(e);if(t)return!this.lexer.state.inLink&&/^<a /i.test(t[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&/^<\/a>/i.test(t[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&/^<(pre|code|kbd|script)(\s|>)/i.test(t[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&/^<\/(pre|code|kbd|script)(\s|>)/i.test(t[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:t[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:t[0]}}link(e){const t=this.rules.inline.link.exec(e);if(t){const e=t[2].trim();if(!this.options.pedantic&&/^</.test(e)){if(!/>$/.test(e))return;const t=x(e.slice(0,-1),"\\");if((e.length-t.length)%2==0)return}else{const e=function(e,t){if(-1===e.indexOf(t[1]))return-1;let n=0;for(let s=0;s<e.length;s++)if("\\"===e[s])s++;else if(e[s]===t[0])n++;else if(e[s]===t[1]&&(n--,n<0))return s;return-1}(t[2],"()");if(e>-1){const n=(0===t[0].indexOf("!")?5:4)+t[1].length+e;t[2]=t[2].substring(0,e),t[0]=t[0].substring(0,n).trim(),t[3]=""}}let n=t[2],s="";if(this.options.pedantic){const e=/^([^'"]*[^\s])\s+(['"])(.*)\2/.exec(n);e&&(n=e[1],s=e[3])}else s=t[3]?t[3].slice(1,-1):"";return n=n.trim(),/^</.test(n)&&(n=this.options.pedantic&&!/>$/.test(e)?n.slice(1):n.slice(1,-1)),b(t,{href:n?n.replace(this.rules.inline.anyPunctuation,"$1"):n,title:s?s.replace(this.rules.inline.anyPunctuation,"$1"):s},t[0],this.lexer)}}reflink(e,t){let n;if((n=this.rules.inline.reflink.exec(e))||(n=this.rules.inline.nolink.exec(e))){const e=t[(n[2]||n[1]).replace(/\s+/g," ").toLowerCase()];if(!e){const e=n[0].charAt(0);return{type:"text",raw:e,text:e}}return b(n,e,n[0],this.lexer)}}emStrong(e,t,n=""){let s=this.rules.inline.emStrongLDelim.exec(e);if(!s)return;if(s[3]&&n.match(/[\p{L}\p{N}]/u))return;if(!(s[1]||s[2]||"")||!n||this.rules.inline.punctuation.exec(n)){const n=[...s[0]].length-1;let r,i,l=n,o=0;const a="*"===s[0][0]?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(a.lastIndex=0,t=t.slice(-1*e.length+n);null!=(s=a.exec(t));){if(r=s[1]||s[2]||s[3]||s[4]||s[5]||s[6],!r)continue;if(i=[...r].length,s[3]||s[4]){l+=i;continue}if((s[5]||s[6])&&n%3&&!((n+i)%3)){o+=i;continue}if(l-=i,l>0)continue;i=Math.min(i,i+l+o);const t=[...s[0]][0].length,a=e.slice(0,n+s.index+t+i);if(Math.min(n,i)%2){const e=a.slice(1,-1);return{type:"em",raw:a,text:e,tokens:this.lexer.inlineTokens(e)}}const c=a.slice(2,-2);return{type:"strong",raw:a,text:c,tokens:this.lexer.inlineTokens(c)}}}}codespan(e){const t=this.rules.inline.code.exec(e);if(t){let e=t[2].replace(/\n/g," ");const n=/[^ ]/.test(e),s=/^ /.test(e)&&/ $/.test(e);return n&&s&&(e=e.substring(1,e.length-1)),e=c(e,!0),{type:"codespan",raw:t[0],text:e}}}br(e){const t=this.rules.inline.br.exec(e);if(t)return{type:"br",raw:t[0]}}del(e){const t=this.rules.inline.del.exec(e);if(t)return{type:"del",raw:t[0],text:t[2],tokens:this.lexer.inlineTokens(t[2])}}autolink(e){const t=this.rules.inline.autolink.exec(e);if(t){let e,n;return"@"===t[2]?(e=c(t[1]),n="mailto:"+e):(e=c(t[1]),n=e),{type:"link",raw:t[0],text:e,href:n,tokens:[{type:"text",raw:e,text:e}]}}}url(e){let t;if(t=this.rules.inline.url.exec(e)){let e,n;if("@"===t[2])e=c(t[0]),n="mailto:"+e;else{let s;do{s=t[0],t[0]=this.rules.inline._backpedal.exec(t[0])?.[0]??""}while(s!==t[0]);e=c(t[0]),n="www."===t[1]?"http://"+t[0]:t[0]}return{type:"link",raw:t[0],text:e,href:n,tokens:[{type:"text",raw:e,text:e}]}}}inlineText(e){const t=this.rules.inline.text.exec(e);if(t){let e;return e=this.lexer.state.inRawBlock?t[0]:c(t[0]),{type:"text",raw:t[0],text:e}}}}const m=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,y=/(?:[*+-]|\d{1,9}[.)])/,$=k(/^(?!bull |blockCode|fences|blockquote|heading|html)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html))+?)\n {0,3}(=+|-+) *(?:\n+|$)/).replace(/bull/g,y).replace(/blockCode/g,/ {4}/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).getRegex(),z=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,T=/(?!\s*\])(?:\\.|[^\[\]\\])+/,R=k(/^ {0,3}\[(label)\]: *(?:\n *)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n *)?| *\n *)(title))? *(?:\n+|$)/).replace("label",T).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),_=k(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g,y).getRegex(),A="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",S=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,I=k("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n *)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n *)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n *)+\\n|$))","i").replace("comment",S).replace("tag",A).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),E=k(z).replace("hr",m).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",A).getRegex(),q={blockquote:k(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",E).getRegex(),code:/^( {4}[^\n]+(?:\n(?: *(?:\n|$))*)?)+/,def:R,fences:/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,heading:/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,hr:m,html:I,lheading:$,list:_,newline:/^(?: *(?:\n|$))+/,paragraph:E,table:f,text:/^[^\n]+/},Z=k("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",m).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code"," {4}[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",A).getRegex(),L={...q,table:Z,paragraph:k(z).replace("hr",m).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",Z).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",A).getRegex()},P={...q,html:k("^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:\"[^\"]*\"|'[^']*'|\\s[^'\"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))").replace("comment",S).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:f,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:k(z).replace("hr",m).replace("heading"," *#{1,6} *[^\n]").replace("lheading",$).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},Q=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,v=/^( {2,}|\\)\n(?!\s*$)/,B="\\p{P}\\p{S}",C=k(/^((?![*_])[\spunctuation])/,"u").replace(/punctuation/g,B).getRegex(),M=k(/^(?:\*+(?:((?!\*)[punct])|[^\s*]))|^_+(?:((?!_)[punct])|([^\s_]))/,"u").replace(/punct/g,B).getRegex(),O=k("^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)[punct](\\*+)(?=[\\s]|$)|[^punct\\s](\\*+)(?!\\*)(?=[punct\\s]|$)|(?!\\*)[punct\\s](\\*+)(?=[^punct\\s])|[\\s](\\*+)(?!\\*)(?=[punct])|(?!\\*)[punct](\\*+)(?!\\*)(?=[punct])|[^punct\\s](\\*+)(?=[^punct\\s])","gu").replace(/punct/g,B).getRegex(),D=k("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)[punct](_+)(?=[\\s]|$)|[^punct\\s](_+)(?!_)(?=[punct\\s]|$)|(?!_)[punct\\s](_+)(?=[^punct\\s])|[\\s](_+)(?!_)(?=[punct])|(?!_)[punct](_+)(?!_)(?=[punct])","gu").replace(/punct/g,B).getRegex(),j=k(/\\([punct])/,"gu").replace(/punct/g,B).getRegex(),H=k(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),U=k(S).replace("(?:--\x3e|$)","--\x3e").getRegex(),X=k("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",U).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),F=/(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/,N=k(/^!?\[(label)\]\(\s*(href)(?:\s+(title))?\s*\)/).replace("label",F).replace("href",/<(?:\\.|[^\n<>\\])+>|[^\s\x00-\x1f]*/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),G=k(/^!?\[(label)\]\[(ref)\]/).replace("label",F).replace("ref",T).getRegex(),J=k(/^!?\[(ref)\](?:\[\])?/).replace("ref",T).getRegex(),K={_backpedal:f,anyPunctuation:j,autolink:H,blockSkip:/\[[^[\]]*?\]\([^\(\)]*?\)|`[^`]*?`|<[^<>]*?>/g,br:v,code:/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,del:f,emStrongLDelim:M,emStrongRDelimAst:O,emStrongRDelimUnd:D,escape:Q,link:N,nolink:J,punctuation:C,reflink:G,reflinkSearch:k("reflink|nolink(?!\\()","g").replace("reflink",G).replace("nolink",J).getRegex(),tag:X,text:/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,url:f},V={...K,link:k(/^!?\[(label)\]\((.*?)\)/).replace("label",F).getRegex(),reflink:k(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",F).getRegex()},W={...K,escape:k(Q).replace("])","~|])").getRegex(),url:k(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/,"i").replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])([\s\S]*?[^\s~])\1(?=[^~]|$)/,text:/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/},Y={...W,br:k(v).replace("{2,}","*").getRegex(),text:k(W.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},ee={normal:q,gfm:L,pedantic:P},te={normal:K,gfm:W,breaks:Y,pedantic:V};class ne{tokens;options;state;tokenizer;inlineQueue;constructor(t){this.tokens=[],this.tokens.links=Object.create(null),this.options=t||e.defaults,this.options.tokenizer=this.options.tokenizer||new w,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,top:!0};const n={block:ee.normal,inline:te.normal};this.options.pedantic?(n.block=ee.pedantic,n.inline=te.pedantic):this.options.gfm&&(n.block=ee.gfm,this.options.breaks?n.inline=te.breaks:n.inline=te.gfm),this.tokenizer.rules=n}static get rules(){return{block:ee,inline:te}}static lex(e,t){return new ne(t).lex(e)}static lexInline(e,t){return new ne(t).inlineTokens(e)}lex(e){e=e.replace(/\r\n|\r/g,"\n"),this.blockTokens(e,this.tokens);for(let e=0;e<this.inlineQueue.length;e++){const t=this.inlineQueue[e];this.inlineTokens(t.src,t.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,t=[]){let n,s,r,i;for(e=this.options.pedantic?e.replace(/\t/g,"    ").replace(/^ +$/gm,""):e.replace(/^( *)(\t+)/gm,((e,t,n)=>t+"    ".repeat(n.length)));e;)if(!(this.options.extensions&&this.options.extensions.block&&this.options.extensions.block.some((s=>!!(n=s.call({lexer:this},e,t))&&(e=e.substring(n.raw.length),t.push(n),!0)))))if(n=this.tokenizer.space(e))e=e.substring(n.raw.length),1===n.raw.length&&t.length>0?t[t.length-1].raw+="\n":t.push(n);else if(n=this.tokenizer.code(e))e=e.substring(n.raw.length),s=t[t.length-1],!s||"paragraph"!==s.type&&"text"!==s.type?t.push(n):(s.raw+="\n"+n.raw,s.text+="\n"+n.text,this.inlineQueue[this.inlineQueue.length-1].src=s.text);else if(n=this.tokenizer.fences(e))e=e.substring(n.raw.length),t.push(n);else if(n=this.tokenizer.heading(e))e=e.substring(n.raw.length),t.push(n);else if(n=this.tokenizer.hr(e))e=e.substring(n.raw.length),t.push(n);else if(n=this.tokenizer.blockquote(e))e=e.substring(n.raw.length),t.push(n);else if(n=this.tokenizer.list(e))e=e.substring(n.raw.length),t.push(n);else if(n=this.tokenizer.html(e))e=e.substring(n.raw.length),t.push(n);else if(n=this.tokenizer.def(e))e=e.substring(n.raw.length),s=t[t.length-1],!s||"paragraph"!==s.type&&"text"!==s.type?this.tokens.links[n.tag]||(this.tokens.links[n.tag]={href:n.href,title:n.title}):(s.raw+="\n"+n.raw,s.text+="\n"+n.raw,this.inlineQueue[this.inlineQueue.length-1].src=s.text);else if(n=this.tokenizer.table(e))e=e.substring(n.raw.length),t.push(n);else if(n=this.tokenizer.lheading(e))e=e.substring(n.raw.length),t.push(n);else{if(r=e,this.options.extensions&&this.options.extensions.startBlock){let t=1/0;const n=e.slice(1);let s;this.options.extensions.startBlock.forEach((e=>{s=e.call({lexer:this},n),"number"==typeof s&&s>=0&&(t=Math.min(t,s))})),t<1/0&&t>=0&&(r=e.substring(0,t+1))}if(this.state.top&&(n=this.tokenizer.paragraph(r)))s=t[t.length-1],i&&"paragraph"===s.type?(s.raw+="\n"+n.raw,s.text+="\n"+n.text,this.inlineQueue.pop(),this.inlineQueue[this.inlineQueue.length-1].src=s.text):t.push(n),i=r.length!==e.length,e=e.substring(n.raw.length);else if(n=this.tokenizer.text(e))e=e.substring(n.raw.length),s=t[t.length-1],s&&"text"===s.type?(s.raw+="\n"+n.raw,s.text+="\n"+n.text,this.inlineQueue.pop(),this.inlineQueue[this.inlineQueue.length-1].src=s.text):t.push(n);else if(e){const t="Infinite loop on byte: "+e.charCodeAt(0);if(this.options.silent){console.error(t);break}throw new Error(t)}}return this.state.top=!0,t}inline(e,t=[]){return this.inlineQueue.push({src:e,tokens:t}),t}inlineTokens(e,t=[]){let n,s,r,i,l,o,a=e;if(this.tokens.links){const e=Object.keys(this.tokens.links);if(e.length>0)for(;null!=(i=this.tokenizer.rules.inline.reflinkSearch.exec(a));)e.includes(i[0].slice(i[0].lastIndexOf("[")+1,-1))&&(a=a.slice(0,i.index)+"["+"a".repeat(i[0].length-2)+"]"+a.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex))}for(;null!=(i=this.tokenizer.rules.inline.blockSkip.exec(a));)a=a.slice(0,i.index)+"["+"a".repeat(i[0].length-2)+"]"+a.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);for(;null!=(i=this.tokenizer.rules.inline.anyPunctuation.exec(a));)a=a.slice(0,i.index)+"++"+a.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);for(;e;)if(l||(o=""),l=!1,!(this.options.extensions&&this.options.extensions.inline&&this.options.extensions.inline.some((s=>!!(n=s.call({lexer:this},e,t))&&(e=e.substring(n.raw.length),t.push(n),!0)))))if(n=this.tokenizer.escape(e))e=e.substring(n.raw.length),t.push(n);else if(n=this.tokenizer.tag(e))e=e.substring(n.raw.length),s=t[t.length-1],s&&"text"===n.type&&"text"===s.type?(s.raw+=n.raw,s.text+=n.text):t.push(n);else if(n=this.tokenizer.link(e))e=e.substring(n.raw.length),t.push(n);else if(n=this.tokenizer.reflink(e,this.tokens.links))e=e.substring(n.raw.length),s=t[t.length-1],s&&"text"===n.type&&"text"===s.type?(s.raw+=n.raw,s.text+=n.text):t.push(n);else if(n=this.tokenizer.emStrong(e,a,o))e=e.substring(n.raw.length),t.push(n);else if(n=this.tokenizer.codespan(e))e=e.substring(n.raw.length),t.push(n);else if(n=this.tokenizer.br(e))e=e.substring(n.raw.length),t.push(n);else if(n=this.tokenizer.del(e))e=e.substring(n.raw.length),t.push(n);else if(n=this.tokenizer.autolink(e))e=e.substring(n.raw.length),t.push(n);else if(this.state.inLink||!(n=this.tokenizer.url(e))){if(r=e,this.options.extensions&&this.options.extensions.startInline){let t=1/0;const n=e.slice(1);let s;this.options.extensions.startInline.forEach((e=>{s=e.call({lexer:this},n),"number"==typeof s&&s>=0&&(t=Math.min(t,s))})),t<1/0&&t>=0&&(r=e.substring(0,t+1))}if(n=this.tokenizer.inlineText(r))e=e.substring(n.raw.length),"_"!==n.raw.slice(-1)&&(o=n.raw.slice(-1)),l=!0,s=t[t.length-1],s&&"text"===s.type?(s.raw+=n.raw,s.text+=n.text):t.push(n);else if(e){const t="Infinite loop on byte: "+e.charCodeAt(0);if(this.options.silent){console.error(t);break}throw new Error(t)}}else e=e.substring(n.raw.length),t.push(n);return t}}class se{options;constructor(t){this.options=t||e.defaults}code(e,t,n){const s=(t||"").match(/^\S*/)?.[0];return e=e.replace(/\n$/,"")+"\n",s?'<pre><code class="language-'+c(s)+'">'+(n?e:c(e,!0))+"</code></pre>\n":"<pre><code>"+(n?e:c(e,!0))+"</code></pre>\n"}blockquote(e){return`<blockquote>\n${e}</blockquote>\n`}html(e,t){return e}heading(e,t,n){return`<h${t}>${e}</h${t}>\n`}hr(){return"<hr>\n"}list(e,t,n){const s=t?"ol":"ul";return"<"+s+(t&&1!==n?' start="'+n+'"':"")+">\n"+e+"</"+s+">\n"}listitem(e,t,n){return`<li>${e}</li>\n`}checkbox(e){return"<input "+(e?'checked="" ':"")+'disabled="" type="checkbox">'}paragraph(e){return`<p>${e}</p>\n`}table(e,t){return t&&(t=`<tbody>${t}</tbody>`),"<table>\n<thead>\n"+e+"</thead>\n"+t+"</table>\n"}tablerow(e){return`<tr>\n${e}</tr>\n`}tablecell(e,t){const n=t.header?"th":"td";return(t.align?`<${n} align="${t.align}">`:`<${n}>`)+e+`</${n}>\n`}strong(e){return`<strong>${e}</strong>`}em(e){return`<em>${e}</em>`}codespan(e){return`<code>${e}</code>`}br(){return"<br>"}del(e){return`<del>${e}</del>`}link(e,t,n){const s=g(e);if(null===s)return n;let r='<a href="'+(e=s)+'"';return t&&(r+=' title="'+t+'"'),r+=">"+n+"</a>",r}image(e,t,n){const s=g(e);if(null===s)return n;let r=`<img src="${e=s}" alt="${n}"`;return t&&(r+=` title="${t}"`),r+=">",r}text(e){return e}}class re{strong(e){return e}em(e){return e}codespan(e){return e}del(e){return e}html(e){return e}text(e){return e}link(e,t,n){return""+n}image(e,t,n){return""+n}br(){return""}}class ie{options;renderer;textRenderer;constructor(t){this.options=t||e.defaults,this.options.renderer=this.options.renderer||new se,this.renderer=this.options.renderer,this.renderer.options=this.options,this.textRenderer=new re}static parse(e,t){return new ie(t).parse(e)}static parseInline(e,t){return new ie(t).parseInline(e)}parse(e,t=!0){let n="";for(let s=0;s<e.length;s++){const r=e[s];if(this.options.extensions&&this.options.extensions.renderers&&this.options.extensions.renderers[r.type]){const e=r,t=this.options.extensions.renderers[e.type].call({parser:this},e);if(!1!==t||!["space","hr","heading","code","table","blockquote","list","html","paragraph","text"].includes(e.type)){n+=t||"";continue}}switch(r.type){case"space":continue;case"hr":n+=this.renderer.hr();continue;case"heading":{const e=r;n+=this.renderer.heading(this.parseInline(e.tokens),e.depth,p(this.parseInline(e.tokens,this.textRenderer)));continue}case"code":{const e=r;n+=this.renderer.code(e.text,e.lang,!!e.escaped);continue}case"table":{const e=r;let t="",s="";for(let t=0;t<e.header.length;t++)s+=this.renderer.tablecell(this.parseInline(e.header[t].tokens),{header:!0,align:e.align[t]});t+=this.renderer.tablerow(s);let i="";for(let t=0;t<e.rows.length;t++){const n=e.rows[t];s="";for(let t=0;t<n.length;t++)s+=this.renderer.tablecell(this.parseInline(n[t].tokens),{header:!1,align:e.align[t]});i+=this.renderer.tablerow(s)}n+=this.renderer.table(t,i);continue}case"blockquote":{const e=r,t=this.parse(e.tokens);n+=this.renderer.blockquote(t);continue}case"list":{const e=r,t=e.ordered,s=e.start,i=e.loose;let l="";for(let t=0;t<e.items.length;t++){const n=e.items[t],s=n.checked,r=n.task;let o="";if(n.task){const e=this.renderer.checkbox(!!s);i?n.tokens.length>0&&"paragraph"===n.tokens[0].type?(n.tokens[0].text=e+" "+n.tokens[0].text,n.tokens[0].tokens&&n.tokens[0].tokens.length>0&&"text"===n.tokens[0].tokens[0].type&&(n.tokens[0].tokens[0].text=e+" "+n.tokens[0].tokens[0].text)):n.tokens.unshift({type:"text",text:e+" "}):o+=e+" "}o+=this.parse(n.tokens,i),l+=this.renderer.listitem(o,r,!!s)}n+=this.renderer.list(l,t,s);continue}case"html":{const e=r;n+=this.renderer.html(e.text,e.block);continue}case"paragraph":{const e=r;n+=this.renderer.paragraph(this.parseInline(e.tokens));continue}case"text":{let i=r,l=i.tokens?this.parseInline(i.tokens):i.text;for(;s+1<e.length&&"text"===e[s+1].type;)i=e[++s],l+="\n"+(i.tokens?this.parseInline(i.tokens):i.text);n+=t?this.renderer.paragraph(l):l;continue}default:{const e='Token with "'+r.type+'" type was not found.';if(this.options.silent)return console.error(e),"";throw new Error(e)}}}return n}parseInline(e,t){t=t||this.renderer;let n="";for(let s=0;s<e.length;s++){const r=e[s];if(this.options.extensions&&this.options.extensions.renderers&&this.options.extensions.renderers[r.type]){const e=this.options.extensions.renderers[r.type].call({parser:this},r);if(!1!==e||!["escape","html","link","image","strong","em","codespan","br","del","text"].includes(r.type)){n+=e||"";continue}}switch(r.type){case"escape":{const e=r;n+=t.text(e.text);break}case"html":{const e=r;n+=t.html(e.text);break}case"link":{const e=r;n+=t.link(e.href,e.title,this.parseInline(e.tokens,t));break}case"image":{const e=r;n+=t.image(e.href,e.title,e.text);break}case"strong":{const e=r;n+=t.strong(this.parseInline(e.tokens,t));break}case"em":{const e=r;n+=t.em(this.parseInline(e.tokens,t));break}case"codespan":{const e=r;n+=t.codespan(e.text);break}case"br":n+=t.br();break;case"del":{const e=r;n+=t.del(this.parseInline(e.tokens,t));break}case"text":{const e=r;n+=t.text(e.text);break}default:{const e='Token with "'+r.type+'" type was not found.';if(this.options.silent)return console.error(e),"";throw new Error(e)}}}return n}}class le{options;constructor(t){this.options=t||e.defaults}static passThroughHooks=new Set(["preprocess","postprocess","processAllTokens"]);preprocess(e){return e}postprocess(e){return e}processAllTokens(e){return e}}class oe{defaults={async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null};options=this.setOptions;parse=this.#e(ne.lex,ie.parse);parseInline=this.#e(ne.lexInline,ie.parseInline);Parser=ie;Renderer=se;TextRenderer=re;Lexer=ne;Tokenizer=w;Hooks=le;constructor(...e){this.use(...e)}walkTokens(e,t){let n=[];for(const s of e)switch(n=n.concat(t.call(this,s)),s.type){case"table":{const e=s;for(const s of e.header)n=n.concat(this.walkTokens(s.tokens,t));for(const s of e.rows)for(const e of s)n=n.concat(this.walkTokens(e.tokens,t));break}case"list":{const e=s;n=n.concat(this.walkTokens(e.items,t));break}default:{const e=s;this.defaults.extensions?.childTokens?.[e.type]?this.defaults.extensions.childTokens[e.type].forEach((s=>{const r=e[s].flat(1/0);n=n.concat(this.walkTokens(r,t))})):e.tokens&&(n=n.concat(this.walkTokens(e.tokens,t)))}}return n}use(...e){const t=this.defaults.extensions||{renderers:{},childTokens:{}};return e.forEach((e=>{const n={...e};if(n.async=this.defaults.async||n.async||!1,e.extensions&&(e.extensions.forEach((e=>{if(!e.name)throw new Error("extension name required");if("renderer"in e){const n=t.renderers[e.name];t.renderers[e.name]=n?function(...t){let s=e.renderer.apply(this,t);return!1===s&&(s=n.apply(this,t)),s}:e.renderer}if("tokenizer"in e){if(!e.level||"block"!==e.level&&"inline"!==e.level)throw new Error("extension level must be 'block' or 'inline'");const n=t[e.level];n?n.unshift(e.tokenizer):t[e.level]=[e.tokenizer],e.start&&("block"===e.level?t.startBlock?t.startBlock.push(e.start):t.startBlock=[e.start]:"inline"===e.level&&(t.startInline?t.startInline.push(e.start):t.startInline=[e.start]))}"childTokens"in e&&e.childTokens&&(t.childTokens[e.name]=e.childTokens)})),n.extensions=t),e.renderer){const t=this.defaults.renderer||new se(this.defaults);for(const n in e.renderer){if(!(n in t))throw new Error(`renderer '${n}' does not exist`);if("options"===n)continue;const s=n,r=e.renderer[s],i=t[s];t[s]=(...e)=>{let n=r.apply(t,e);return!1===n&&(n=i.apply(t,e)),n||""}}n.renderer=t}if(e.tokenizer){const t=this.defaults.tokenizer||new w(this.defaults);for(const n in e.tokenizer){if(!(n in t))throw new Error(`tokenizer '${n}' does not exist`);if(["options","rules","lexer"].includes(n))continue;const s=n,r=e.tokenizer[s],i=t[s];t[s]=(...e)=>{let n=r.apply(t,e);return!1===n&&(n=i.apply(t,e)),n}}n.tokenizer=t}if(e.hooks){const t=this.defaults.hooks||new le;for(const n in e.hooks){if(!(n in t))throw new Error(`hook '${n}' does not exist`);if("options"===n)continue;const s=n,r=e.hooks[s],i=t[s];le.passThroughHooks.has(n)?t[s]=e=>{if(this.defaults.async)return Promise.resolve(r.call(t,e)).then((e=>i.call(t,e)));const n=r.call(t,e);return i.call(t,n)}:t[s]=(...e)=>{let n=r.apply(t,e);return!1===n&&(n=i.apply(t,e)),n}}n.hooks=t}if(e.walkTokens){const t=this.defaults.walkTokens,s=e.walkTokens;n.walkTokens=function(e){let n=[];return n.push(s.call(this,e)),t&&(n=n.concat(t.call(this,e))),n}}this.defaults={...this.defaults,...n}})),this}setOptions(e){return this.defaults={...this.defaults,...e},this}lexer(e,t){return ne.lex(e,t??this.defaults)}parser(e,t){return ie.parse(e,t??this.defaults)}#e(e,t){return(n,s)=>{const r={...s},i={...this.defaults,...r};!0===this.defaults.async&&!1===r.async&&(i.silent||console.warn("marked(): The async option was set to true by an extension. The async: false option sent to parse will be ignored."),i.async=!0);const l=this.#t(!!i.silent,!!i.async);if(null==n)return l(new Error("marked(): input parameter is undefined or null"));if("string"!=typeof n)return l(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(n)+", string expected"));if(i.hooks&&(i.hooks.options=i),i.async)return Promise.resolve(i.hooks?i.hooks.preprocess(n):n).then((t=>e(t,i))).then((e=>i.hooks?i.hooks.processAllTokens(e):e)).then((e=>i.walkTokens?Promise.all(this.walkTokens(e,i.walkTokens)).then((()=>e)):e)).then((e=>t(e,i))).then((e=>i.hooks?i.hooks.postprocess(e):e)).catch(l);try{i.hooks&&(n=i.hooks.preprocess(n));let s=e(n,i);i.hooks&&(s=i.hooks.processAllTokens(s)),i.walkTokens&&this.walkTokens(s,i.walkTokens);let r=t(s,i);return i.hooks&&(r=i.hooks.postprocess(r)),r}catch(e){return l(e)}}}#t(e,t){return n=>{if(n.message+="\nPlease report this to https://github.com/markedjs/marked.",e){const e="<p>An error occurred:</p><pre>"+c(n.message+"",!0)+"</pre>";return t?Promise.resolve(e):e}if(t)return Promise.reject(n);throw n}}}const ae=new oe;function ce(e,t){return ae.parse(e,t)}ce.options=ce.setOptions=function(e){return ae.setOptions(e),ce.defaults=ae.defaults,n(ce.defaults),ce},ce.getDefaults=t,ce.defaults=e.defaults,ce.use=function(...e){return ae.use(...e),ce.defaults=ae.defaults,n(ce.defaults),ce},ce.walkTokens=function(e,t){return ae.walkTokens(e,t)},ce.parseInline=ae.parseInline,ce.Parser=ie,ce.parser=ie.parse,ce.Renderer=se,ce.TextRenderer=re,ce.Lexer=ne,ce.lexer=ne.lex,ce.Tokenizer=w,ce.Hooks=le,ce.parse=ce;const he=ce.options,pe=ce.setOptions,ue=ce.use,ke=ce.walkTokens,ge=ce.parseInline,fe=ce,de=ie.parse,xe=ne.lex;e.Hooks=le,e.Lexer=ne,e.Marked=oe,e.Parser=ie,e.Renderer=se,e.TextRenderer=re,e.Tokenizer=w,e.getDefaults=t,e.lexer=xe,e.marked=ce,e.options=he,e.parse=fe,e.parseInline=ge,e.parser=de,e.setOptions=pe,e.use=ue,e.walkTokens=ke}));
        
        return module.exports;
    })();

    const mathBody = tex => '$' + tex.replace(/\\vert\{\}/g, '|').replace(/(\\\\)\[\d+(?:\.\d+)?(?:pt|px|em|ex|mm|cm)\]/g, '$1').replace(/\s+/g, ' ').trim() + '$';
    // Keep unfamiliar component tags out of Markdown's multi-line HTML blocks.
    // Never consume the contents of a paired tag: they may be visible prose.
    const componentTag = /^ {0,3}<\/?([A-Z][\w-]+|[a-z][\w]*-[\w-]+)(?:[ \t]+[\w:-]+(?:[ \t]*=[ \t]*(?:"[^"\n]*"|'[^'\n]*'))?)*[ \t]*\/?>[ \t]*(?:\n|$)/;
    function readComponentTag(source) {
        const match = componentTag.exec(source);
        if (!match) return;
        const product = /^ {0,3}<EntityCard entity_id="\d+" entity_type="product" title="[^"\n]+"\/>[ \t]*\n(?=[^\s<])/.test(source);
        return { type: 'gycComponent', raw: match[0], name: match[1], product };
    }

    // Gemini renders math before Markdown and accepts bold next to CJK punctuation.
    markdown.use({ tokenizer: {
        del(source) {
            const match = /^~~(?=\S)([\s\S]*?\S)~~/.exec(source);
            return match ? { type: 'del', raw: match[0], text: match[1], tokens: this.lexer.inlineTokens(match[1]) } : undefined;
        }
    }, extensions: [{
        name: 'gycComponent', level: 'block',
        tokenizer: readComponentTag
    }, {
        // Inline disclosure payloads have no text node in the collapsed page.
        // Use an inline token so code, escaped examples and malformed tags survive.
        name: 'gycExpansion', level: 'inline',
        start: source => source.indexOf('<Expansion '),
        tokenizer(source) {
            const match = /^<Expansion term="[^"<>\n]+">[^<>\n]+<\/Expansion>/.exec(source);
            if (match) return { type: 'gycExpansion', raw: match[0], text: '' };
        }
    }, {
        name: 'gycMath', level: 'inline',
        start: source => source.indexOf('$'),
        tokenizer(source) {
            const match = /^\$\$([\s\S]+?)\$\$/.exec(source) || /^\$(?!\s)([^\n$]*?[^\s$])\$/.exec(source);
            if (match) return { type: 'gycMath', raw: match[0], text: mathBody(match[1]) };
        }
    }, {
        name: 'gycEm', level: 'inline',
        start: source => source.indexOf('*'),
        tokenizer(source) {
            const match = /^\*(?!\*)((?:\*\*[^\n]+?\*\*|[^*\n])+)\*(?!\*)/.exec(source);
            if (match && !/^\s|\s$/.test(match[1])) return { type: 'gycEm', raw: match[0], tokens: this.lexer.inlineTokens(match[1]) };
        }
    }, {
        name: 'gycStrong', level: 'inline',
        start: source => source.indexOf('**'),
        tokenizer(source) {
            const match = /^\*\*([^\n]+?)\*\*/.exec(source);
            if (match && !/^\s|\s$/.test(match[1])) return { type: 'gycStrong', raw: match[0], tokens: this.lexer.inlineTokens(match[1]) };
        }
    }] });

    function prepareComparisonMessage(message, source) {
        const citations = message.citations ?? null;
        const attachments = source === 'dom' ? (message.attachments ?? null) : (message.attachments ?? []).slice();
        const normalizeLiteral = text => String(text ?? '').replace(/\r\n?/g, '\n').replace(/\u00a0/g, ' ').trim();
        const normalize = text => normalizeLiteral(text).replace(/[ \t]+\n/g, '\n').replace(/\n(?:[ \t]*\n)+/g, '\n');
        if (message.role === 'user') {
            // User prose is literal, not Markdown; protect code blocks before
            // folding layout-only line tails and paragraph spacing.
            const values = [];
            let prefix = 'GYC_USER_CODE_';
            const text = String(message.comparisonBody ?? message.text ?? '');
            while (text.includes(prefix)) prefix += '_';
            const prose = markdown.lexer(text).map(token => {
                if (token.type !== 'code') return token.raw;
                values.push(token.raw);
                return `${prefix}${values.length - 1}_END\n`;
            }).join('');
            const body = normalize(prose.replace(/^ {1,3}(?=\S)/gm, '')).replace(new RegExp(`${prefix}(\\d+)_END`, 'g'), (_, index) => values[Number(index)]);
            return { body: body.trim(), citations, attachments };
        }
        if (source === 'dom') {
            let body = normalize(message.comparisonBody ?? message.text);
            for (const [index, value] of (message.comparisonCode?.values ?? []).entries()) {
                body = body.replaceAll(`${message.comparisonCode.prefix}${index}_END`, value);
            }
            return { body, citations, attachments };
        }

        const text = String(message.comparisonBody ?? message.text ?? '');
        let prefix = 'GYC_CODE_';
        while (text.includes(prefix)) prefix += '_';

        const decode = text => String(text ?? '').replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos|nbsp|#39);/gi, (entity, name) => {
            if (name[0] === '#') {
                const number = name[1].toLowerCase() === 'x' ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
                return Number.isFinite(number) && number <= 0x10ffff ? String.fromCodePoint(number) : entity;
            }
            return { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }[name.toLowerCase()] ?? entity;
        });
        const codeBodies = [];
        const keepCode = value => {
            const key = `${prefix}BODY_${codeBodies.length}_END`;
            codeBodies.push(value);
            return key;
        };
        // Protect display math before block parsing: Gemini's math renderer sees
        // quote markers and optional TeX row spacing before Markdown consumes them.
        const displayMathKeys = [];
        const renderedText = text.replace(/(`{3,})[\s\S]*?\1|(~{3,})[\s\S]*?\2|(`+)[^\n]*?\3|\$\$([\s\S]+?)\$\$(\[cite: \d+(?:, \d+)*\])?/g,
            (raw, fence, tildeFence, code, tex, marker, offset) => {
                if (tex === undefined) return raw;
                const linePrefix = text.slice(text.lastIndexOf('\n', offset - 1) + 1, offset);
                const literalMarker = marker && /^ {2}$/.test(linePrefix);
                const key = keepCode(mathBody(tex) + (literalMarker ? '\n' + marker : ''));
                displayMathKeys.push(key);
                return key + (marker && !literalMarker ? marker : '');
            });
        // Gemini emits a native image as a standalone HTML token. Leave code,
        // inline examples, unknown attributes and the original API text intact.
        const imageLine = raw => {
            const match = /^<Image alt="([^"\n]*)" caption="([^"\n]*)" src="([^"\n]+)"\s*\/>$/.exec(raw.trim());
            if (!match) return false;
            attachments.push({ type: 'image', alt: decode(match[1]), caption: decode(match[2]) });
            return true;
        };
        const components = [];
        const component = token => {
            if (!token.product && !imageLine(token.raw)) components.push({ name: token.name, raw: token.raw.trim() });
            return '';
        };
        const inline = tokens => (tokens ?? []).map((token, i) => {
            if (token.type === 'html' &&
                (!i || /\n[ \t]*$/.test(tokens[i - 1].raw)) &&
                (i + 1 === tokens.length || /^[ \t]*\n/.test(tokens[i + 1].raw))) {
                const tag = readComponentTag(token.raw);
                if (tag) return component(tag);
            }
            if (token.tokens) return inline(token.tokens);
            if (token.type === 'gycMath') return keepCode(token.text);
            if (token.type === 'br') return '\n';
            if (token.type === 'html' && /^<br\s*\/?>$/i.test(token.raw)) return '\n';
            if (token.type === 'codespan') return keepCode(decode(token.text));
            if (token.type === 'image') {
                attachments.push({ type: 'image', alt: decode(token.text), url: token.href });
                return '';
            }
            let value = decode(token.text ?? token.raw ?? '');
            for (const citation of citations || []) {
                if (/^\[cite: \d+(?:, \d+)*\]$/.test(citation.label || '')) value = value.replaceAll(citation.label, '');
            }
            return value;
        }).join('');
        const blocks = tokens => (tokens ?? []).map(token => {
            switch (token.type) {
                case 'space': case 'def': case 'hr': return '';
                case 'gycComponent': return component(token);
                case 'list': return token.items.map(item => blocks(item.tokens).replace(/^ {1,3}(?=\S)/gm, '')).join('\n');
                case 'blockquote': return blocks(token.tokens);
                case 'table': return [token.header, ...token.rows].map(row => row.map(cell => inline(cell.tokens)).join('\t')).join('\n');
                case 'code': return keepCode(token.text);
                case 'html': return imageLine(token.raw) ? '' : token.text;
                default: return token.tokens ? inline(token.tokens) : decode(token.text ?? token.raw ?? '');
            }
        }).filter(Boolean).join('\n');
        let renderedBody = blocks(markdown.lexer(renderedText));
        for (const key of displayMathKeys) renderedBody = renderedBody.replaceAll(key, '\n' + key + '\n');
        const body = normalize(renderedBody)
            .replace(new RegExp(`${prefix}BODY_(\\d+)_END`, 'g'), (_, index) => codeBodies[Number(index)]);
        return { body, citations, attachments, components };
    }

// --- Pure parsers and fetch helpers (Node + browser, for tests via injected fetchImpl) ---
// MIT reference style: original concise stdlib impl based on public Gemini batchexecute protocol (hNvQHb, SNlM0e, FdrFJe, cfb2h, [cid,limit,null,1,[1],[4],null,1] selector). Source: protocol facts from live probe evidence. No AGPL copy.

function sanitizeFileName(str) {
    if (!str) return "";
    let clean = str.replace(/[\r\n]+/g, ' ')
                   .replace(/[\\/:"*?<>|]+/g, '')
                   .replace(/\s+/g, '-')      // 空格轉減號
                   .replace(/-+/g, '-')       // 壓縮連續減號
                   .replace(/^-+|-+$/g, '');  // 移除頭尾減號
    return clean.substring(0, 60);
}

function getTimestamp() {
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}` +
           `_${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
}

function cleanContent(text) {
    return String(text || '').replace(/\r\n?/g, '\n').trim();
}

function readGeminiQueryLine(line) {
    let text = line.textContent;
    // Only remove proven template wrapper nodes, never the user's own spaces.
    const nodes = [...line.childNodes].filter(node => node.nodeType !== 8);
    if (nodes.length > 2 && nodes[0].nodeType === 3 && nodes[0].textContent === ' ' &&
        nodes.at(-1).nodeType === 3 && nodes.at(-1).textContent === ' ') text = text.slice(1, -1);
    return line.classList.contains('query-bullet-item') ? '- ' + text : text;
}

function readGeminiQuery(node) {
    const lines = node.querySelectorAll('.query-text-line, .query-bullet-item, ol.query-numbered-list > li.query-numbered-item');
    if (!lines.length) return cleanContent(node.querySelector('.query-text')?.textContent);
    const nextNumberByList = new Map();
    return cleanContent(Array.from(lines, line => {
        const text = readGeminiQueryLine(line);
        if (!line.classList.contains('query-numbered-item')) return text;
        const list = line.parentElement;
        const number = nextNumberByList.get(list) ?? list.start;
        nextNumberByList.set(list, number + 1);
        return `${number}. ${text}`;
    }).join('\n'));
}

// Grouped suggestions are latest-answer-only; single FollowUp labels remain
// visible on earlier answers too. Never render hidden click-query payloads.
function renderElicitations(text, latest) {
    const decode = value => value.replace(/&(amp|quot|apos|lt|gt|#39);/g, (_, name) => ({ amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', '#39': "'" })[name]);
    const label = value => decode(value).replace(/([\\`*_{}[\]<>#+.!|~-])/g, '\\$1');
    const attributes = String.raw`(?:\s+[\w:-]+\s*=\s*(?:"[^"]*"|'[^']*'))*\s*`;
    const readAttributes = source => Object.fromEntries([...source.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)]
        .map(match => [match[1], match[2] ?? match[3]]));
    const followUp = new RegExp('(`{3,})[\\s\\S]*?\\1|(~{3,})[\\s\\S]*?\\2|(`+)[^\\n]*?\\3|^ {0,3}<FollowUp(' + attributes + ')/>[ \\t]*$', 'gm');
    text = text.replace(followUp, (raw, fence, tilde, code, value) => {
        if (value === undefined) return raw;
        const attrs = readAttributes(value);
        return attrs.label === undefined || attrs.query === undefined ? raw : label(attrs.label);
    });
    const item = '<Elicitation(' + attributes + ')/>';
    const group = new RegExp('(?:^|\\n) {0,3}<ElicitationsGroup(' + attributes + ')>\\s*((?:' + item + '\\s*)+)</ElicitationsGroup>\\s*$').exec(text);
    if (!group || markdown.lexer(text).some(token => token.type === 'code' && token.raw.includes(group[0].trim()))) return text;
    const attrs = readAttributes(group[1]);
    const items = [...group[2].matchAll(new RegExp(item, 'g'))].map(match => readAttributes(match[1]));
    if (attrs.message === undefined || items.some(item => item.label === undefined || item.query === undefined)) return text;
    const labels = [attrs.message, ...items.map(item => item.label)];
    const visible = latest ? labels.map(label).join('\n\n') : '';
    return text.slice(0, group.index).trimEnd() + (visible ? '\n\n' + visible : '');
}

function renderProductGrids(text, candidate, warnings) {
    if (!text.includes('<ProductGrid')) return text;
    const groups = candidate?.[12]?.[0]?.['16'];
    const products = new Map();
    for (const group of Array.isArray(groups) ? groups : []) {
        for (const product of Array.isArray(group?.[3]) ? group[3] : []) {
            const id = product?.[19];
            if (typeof id !== 'string') continue;
            if (!products.has(id)) products.set(id, []);
            products.get(id).push(product);
        }
    }
    const escape = value => value.replace(/&/g, '&amp;').replace(/([\\`*_{}[\]<>#+.!|~-])/g, '\\$1');
    // Only native standalone grids are interpreted; code and unknown markup stay.
    return text.replace(/(`{3,})[\s\S]*?\1|(~{3,})[\s\S]*?\2|(`+)[^\n]*?\3|^ {0,3}<ProductGrid title="[^"]*">\s*((?:<Product id="[^"]+"\s*\/>\s*)+)<\/ProductGrid>[ \t]*(?=\n|$)/gm,
        (raw, fence, tilde, code, items) => {
            if (items === undefined) return raw;
            const selected = [...items.matchAll(/<Product id="([^"]+)"/g)].map(match => products.get(match[1]));
            if (selected.some(matches => matches?.length !== 1 || ![10, 12, 13, 27].every(index => typeof matches[0][index] === 'string' && matches[0][index].trim()) ||
                !/^https?:\/\//.test(matches[0][12]))) {
                warnings.add('部分商品卡片缺少唯一對應或完整文字，已保留原始商品標記');
                return raw;
            }
            return selected.map(([product]) => `[${escape(product[10])}](<${product[12].replace(/[<>\s]/g, char => encodeURIComponent(char))}>)\n\n${escape(product[13])}\n\n${escape(product[27])}`).join('\n\n');
        });
}
// Protocol fields verified against the user's hNvQHb response, not UI text.
function parseGeminiApiData(rawTurns) {
    if (!Array.isArray(rawTurns)) throw new Error('Gemini 回合格式已改變');
    const turns = [];
    const warnings = new Set();
    const seen = new Set();
    for (const turn of rawTurns.slice().reverse()) {
        if (!Array.isArray(turn)) { warnings.add('部分回合格式無法解析'); continue; }
        const id = turn[0]?.[1];
        if (id && seen.has(id)) continue;
        if (id) seen.add(id);
        const stamp = turn[4];
        const ms = Array.isArray(stamp) && Number.isFinite(stamp[0]) ? stamp[0] * 1000 + (stamp[1] || 0) / 1e6 : NaN;
        const timestamp = Number.isFinite(ms) ? new Date(ms) : null;
        const dateStr = timestamp && !Number.isNaN(timestamp.getTime()) ? timestamp.toLocaleString('zh-TW') : '';
        const sourceIds = id ? [id + ':user'] : [];
        const user = turn[2]?.[0]?.[0];
        if (typeof user === 'string' && user.trim()) {
            turns.push({ type: 'user', sourceIds, text: cleanContent(user), timestamp, dateStr });
        } else {
            warnings.add('部分使用者訊息沒有文字，可能含未嵌入的附件');
            turns.push({ type: 'user', sourceIds, text: '> [非文字內容]', comparisonBody: '', timestamp, dateStr });
        }
        const candidates = Array.isArray(turn[3]?.[0]) ? turn[3][0] : [];
        const selectedId = turn[3]?.[3];
        const hasSelection = typeof selectedId === 'string' && selectedId.length > 0;
        const matched = hasSelection ? candidates.filter(candidate => candidate?.[0] === selectedId) : [];
        let selected;
        let isAlt = false;
        if (matched.length === 1) selected = matched;
        else if (!hasSelection && candidates.length === 1) selected = candidates;
        else {
            selected = candidates;
            isAlt = candidates.length > 1;
            warnings.add(candidates.length ? '無法確認目前回答，已保留可取得的候選回答' : '部分回合沒有回答正文，可能仍在生成');
        }
        const citations = [];
        const attachments = [];
        const answers = selected.map((candidate, index) => {
            const rawText = candidate?.[1]?.[0];
            const hasText = typeof rawText === 'string' && Boolean(rawText.trim());
            if (!hasText) warnings.add('部分回答沒有文字正文');
            const text = hasText ? cleanContent(rawText) : '> [非文字回答]';
            let comparisonBody = hasText ? text : '';
            // Typed YouTube resource records identify a non-visible trailing
            // renderer token. Preserve its real link separately, not as prose.
            const resources = candidate?.[12]?.[4];
            for (const resource of Array.isArray(resources) ? resources : []) {
                const marker = resource?.[0]?.[0];
                const video = resource?.[4]?.[0]?.[0];
                if (resource?.[0]?.[6]?.[0] !== 'YouTube' ||
                    typeof marker !== 'string' || !/^http:\/\/googleusercontent\.com\/youtube_content\/\d+$/.test(marker) ||
                    !Array.isArray(video) || typeof video[0] !== 'string' || typeof video[2] !== 'string' ||
                    !/^https?:\/\/(?:www\.)?youtube\.com\/watch\?v=/.test(video[2]) ||
                    !comparisonBody.endsWith('\n' + marker) || markdown.lexer(comparisonBody).at(-1)?.type === 'code') continue;
                attachments.push({ type: 'video', name: video[0], url: video[2] });
                comparisonBody = comparisonBody.slice(0, -marker.length).trimEnd();
            }
            // Native source-chip metadata identifies these markers as citations;
            // ordinary text that merely looks like a marker remains body text.
            const sources = [candidate?.[12]?.[0]?.['44'], candidate?.[12]?.[8]?.['44']].flatMap(records => Array.isArray(records) ? records : []);
            if (Array.isArray(sources)) {
                for (const source of sources) {
                    const marker = source?.[0]?.[0];
                    if (typeof marker !== 'string' || !/^\[cite: \d+(?:, \d+)*\]$/.test(marker) || !comparisonBody.includes(marker)) continue;
                    citations.push({ label: marker });
                }
            }
            const prefix = isAlt ? `**候選回答 ${index + 1}（目前選取未確認）**\n\n` : '';
            return { text: prefix + (hasText ? renderElicitations(text, turn === rawTurns[0]) : text), comparisonBody: prefix + (hasText ? renderElicitations(renderProductGrids(comparisonBody, candidate, warnings), turn === rawTurns[0]) : '') };
        });
        if (answers.length) turns.push({ type: 'ai', sourceIds: id ? [id + ':ai'] : [], text: answers.map(answer => answer.text).join('\n\n---\n\n'), comparisonBody: answers.map(answer => answer.comparisonBody).join('\n\n---\n\n'), visibleText: answers.map(answer => answer.comparisonBody || answer.text).join('\n\n---\n\n'), citations: citations.length ? citations : null, attachments, timestamp, dateStr, isAlt });
    }
    return { turns, parseWarnings: [...warnings] };
}

function renderGeminiApiMarkdown(turns, warnings = []) {
    return renderConversation(turns.map(turn => ({
        ...turn,
        role: turn.role || (turn.type === 'user' ? 'user' : 'assistant'),
        time: turn.time || turn.timestamp || turn.dateStr || turn.date || turn.createdAt
    })), {
        site: 'Gemini',
        url: typeof location === 'undefined' ? '' : location.href,
        incompleteReasons: incompleteFromWarnings(warnings)
    });
}

function parseGeminiRpc(text) {
    for (const line of text.replace(/^\)\]\}'\s*/, '').split('\n')) {
        if (!line.trim().startsWith('[')) continue;
        let frames;
        try { frames = JSON.parse(line); } catch { continue; }
        if (!Array.isArray(frames)) continue;
        for (const frame of frames) {
            if (frame?.[0] !== 'wrb.fr' || frame[1] !== 'hNvQHb') continue;
            if (typeof frame[2] !== 'string') throw new Error('Gemini 拒絕歷史讀取或對話不存在');
            const data = JSON.parse(frame[2]);
            if (!Array.isArray(data?.[0])) throw new Error('Gemini 歷史回應格式已改變');
            return data;
        }
    }
    throw new Error('Gemini RPC 回應無法解析');
}

async function geminiFetchHistory(cid, limit, tokens, authuser, fetchImpl = fetch) {
    if (!tokens?.SNlM0e || !tokens?.cfb2h) throw new Error('缺少 Gemini 登入資訊');
    const query = new URLSearchParams({
        rpcids: 'hNvQHb', 'source-path': authuser ? `/u/${authuser}/app` : '/app',
        bl: tokens.cfb2h, hl: 'en', _reqid: String(100000 + limit), rt: 'c', authuser: String(authuser || 0)
    });
    if (tokens.FdrFJe) query.set('f.sid', tokens.FdrFJe);
    const body = new URLSearchParams({
        at: tokens.SNlM0e,
        'f.req': JSON.stringify([[['hNvQHb', buildRpcRequest(cid, limit), null, 'generic']]])
    });
    const response = await fetchImpl('/_/BardChatUi/data/batchexecute?' + query, {
        method: 'POST', credentials: 'include', signal: AbortSignal.timeout(30000),
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body: body.toString()
    });
    if (!response.ok) throw new Error(`Gemini API HTTP ${response.status}`);
    return parseGeminiRpc(await response.text());
}

async function collectGeminiHistory(cid, tokens, authuser, fetchImpl = fetch) {
    const collected = new Map();
    const warnings = [];
    let exhausted = false;
    // No verified cursor request slot: grow the known history-limit field.
    for (let limit = 100; ; limit = Math.min(10000, limit * 2)) {
        let data;
        try { data = await geminiFetchHistory(cid, limit, tokens, authuser, fetchImpl); }
        catch (error) {
            if (!collected.size) throw error;
            warnings.push('擴大歷史讀取時失敗，僅保留已取得的回合');
            break;
        }
        const previous = collected.size;
        for (const turn of data[0]) {
            const id = turn?.[0]?.[1];
            if (typeof id !== 'string' || !id) {
                warnings.push('部分回合缺少 ID，無法安全合併');
                continue;
            }
            collected.set(id, turn);
        }
        if (!data[1] && data[0].length < limit) { exhausted = true; break; }
        if (limit === 10000) { warnings.push('達到 10000 回合安全上限，無法確認全文'); break; }
        if (collected.size === previous) { warnings.push('伺服器沒有回傳更早回合，仍無法確認全文'); break; }
    }
    return { rawTurns: [...collected.values()], warnings, exhausted };
}

function getAuthParams() {
    if (typeof location === 'undefined') return { authuser: 0 };
    let authuser = 0;
    const url = location.href;
    let m = url.match(/\/u\/(\d+)\//);
    if (m) authuser = parseInt(m[1], 10);
    m = url.match(/[?&]authuser=(\d+)/);
    if (m) authuser = parseInt(m[1], 10);
    return { authuser };
}


function findCurrentConversationId() {
    const match = location.pathname.match(/^\/(?:u\/\d+\/)?app\/([0-9a-f]+)\/?$/i);
    return match ? `c_${match[1]}` : null;
}

function buildRpcRequest(cid, limit) {
    return JSON.stringify([cid, limit, null, 1, [1], [4], null, 1]);
}

    // BEGIN GENERATED EXPORT RENDERER
    const EXPORT_RENDERER_PROVIDER = 'gemini';
// Shared Markdown rendering; embedded at build time, never loaded at runtime.
// Provider parsing, and visibility remain in each userscript.
    function styleExportTools(container) {
        const [menu, fab] = container.children;
        const style = container.ownerDocument.createElement('style');
        const id = '#' + container.id;
        style.textContent = `
${id} {gap:10px!important;max-width:calc(100vw - 36px)}
${id} > div {display:grid;width:min(224px,calc(100vw - 36px));box-sizing:border-box;padding:5px;gap:2px;background:#161b22;border:1px solid #414b59;border-radius:14px;box-shadow:0 10px 28px #0004;overflow:auto;max-height:calc(100dvh - 100px);transition:opacity .15s,transform .15s;transform-origin:bottom right}
${id} > div > button {appearance:none;display:flex;align-items:center;gap:9px;text-align:left;width:100%;min-width:0;height:46px;padding:0 14px;border:0;border-radius:9px;background:transparent;color:#f0f5ff;font:600 15px/1.4 system-ui,sans-serif;white-space:nowrap;cursor:pointer;box-shadow:none}
${id} > div > button:hover:enabled {background:#273344}
${id} > div > button[data-stop] {background:#2b4b89}
${id} > div > button[data-stop]:hover:enabled {background:#355ba1}
${id} [data-stop]::before {content:"";width:10px;height:10px;flex:none;background:currentColor;border-radius:2px}
${id} [data-stop] span {margin-left:auto;overflow:hidden;text-overflow:ellipsis;font:500 13px/1.5 system-ui,sans-serif;color:#e0eaff;font-variant-numeric:tabular-nums}
${id} button:focus-visible {outline:2px solid #a8c8ff;outline-offset:-3px}
${id} button:disabled {opacity:.8;cursor:default}
${id} > button[aria-expanded=true] {font-size:0!important;width:44px!important;height:44px!important;background:#20252d!important;transform:none!important}
${id} > button[aria-expanded=true] > * {display:none}
${id} > button[aria-expanded=true]::before {content:"×";font:300 28px/1 system-ui;color:#edf2fa}
`;
        container.append(style);
        const sync = event => {
            menu.inert = menu.style.pointerEvents !== 'auto';
            fab.setAttribute('aria-expanded', String(!menu.inert));
            if (event?.detail === 0 && !menu.inert) menu.querySelector('button:enabled')?.focus({ preventScroll: true });
        };
        sync();
        fab.addEventListener('click', sync);
        container.addEventListener('keydown', event => {
            if (event.key === 'Escape' && !menu.inert) {
                event.stopPropagation();
                fab.click();
                fab.focus();
            }
        });
    }

    // Keep the provider's original button as its progress sink. The replacement
    // occupies exactly the same grid row, including during nested scans.
    function showStopRow(action, requestStop) {
        const stop = action.ownerDocument.createElement('button');
        stop.type = 'button';
        stop.dataset.stop = '';
        stop.textContent = '停止';
        stop.title = '停止目前工作，不產生檔案';
        const progress = action.ownerDocument.createElement('span');
        stop.append(progress);
        const update = () => {
            const label = action.textContent.trim();
            const detail = label.split('｜').at(-1).replace(/^已存\s*/, '');
            progress.textContent = /匯出$|到頂端$/.test(label) ? '準備中' : detail;
            stop.title = '停止目前工作 · ' + label;
        };
        const watch = new MutationObserver(update);
        watch.observe(action, { childList: true, characterData: true, subtree: true });
        update();
        const others = [...action.parentElement.children].filter(row => row !== action && !row.disabled);
        for (const row of others) row.disabled = true;
        const focused = action.ownerDocument.activeElement === action;
        action.replaceWith(stop);
        if (focused) stop.focus({ preventScroll: true });
        stop.addEventListener('click', () => {
            requestStop();
            watch.disconnect();
            stop.disabled = true;
            stop.textContent = '停止中…';
        }, { once: true });
        return () => {
            watch.disconnect();
            const active = stop.ownerDocument.activeElement;
            const restoreFocus = active === stop || (focused && stop.disabled && active === stop.ownerDocument.body);
            stop.replaceWith(action);
            for (const row of others) row.disabled = false;
            if (restoreFocus) queueMicrotask(() => {
                if (action.ownerDocument.activeElement === action.ownerDocument.body) action.focus({ preventScroll: true });
            });
        };
    }

    function formatTimeRange(messages, fallback = '') {
        const times = messages.map(message => message?.time || message?.createdAt || message?.date)
            .filter(Boolean).map(value => value instanceof Date ? value.toLocaleString('zh-TW') : String(value));
        const first = times[0] || fallback, last = times.at(-1);
        if (!first || !last || first === last) return first || '';
        const [firstDay] = first.split(' '), [lastDay, ...lastRest] = last.split(' ');
        return `${first} – ${firstDay === lastDay && lastRest.length ? lastRest.join(' ') : last}`;
    }

    function incompleteFromWarnings(warnings = []) {
        const missing = [
            /不完整|沒有取得全文|未取得全部|未取得完整|未確認.*歷史|無法確認.*全文|仍無法確認|後續資料|後續分頁|分頁標記|回應只有/,
            /缺少目前分支|部分父訊息|訊息鏈.*循環|分支.*(未確認|無法|缺失)|無法.*確認.*(分支|目前回答|上游|順序|頂端)|分支完整性未.*確認/,
            /無法.*(解析|識別)|文字解析未完成|未支援.*內容|正文未回傳|缺少.*(正文|ID)|沒有文字|沒有正文|沒有回答正文|沒有可識別|部分回合格式|未載入正文|內容未載入|已略過|truncated/,
            /安全.*上限|步數上限|掃描.*上限|非底部停滯|未到達|僅保留已取得|DOM 標示|空訊息殼|nontext missing body|無法安全銜接/,
            /Artifact.*(對不上原文|片段不唯一)/
        ];
        return [...new Set(warnings.filter(Boolean).flatMap(value => String(value).split(/[；\r\n]+/))
            .map(value => value.replace(/^⚠️?\s*/, '').trim()).filter(value =>
                // An identified but unembedded attachment is a hint, not missing content (AGENTS.md).
                !/相對時間|時間戳|前置進度|思考前置|來源取得失敗|附件|未嵌入/.test(value) && missing.some(pattern => pattern.test(value))))];
    }

    function buildComHeader({ site = '', url = '', time = '', incompleteReasons = [] } = {}) {
        // The site is already in the filename prefix and the URL.
        const lines = [time && `> **對話時間**：${time}`,
            url && `> **網址**：${String(url).replace(/#.*$/, '')}`].filter(Boolean);
        let header = lines.length ? lines.join('\n>\n') + '\n\n' : '';
        const reasons = [...new Set(incompleteReasons.filter(Boolean).map(reason => String(reason).replace(/\s*\r?\n\s*/g, '；').trim()))];
        if (reasons.length) header += `> **不完整**：${reasons.join('；')}\n\n`;
        return header;
    }

    function formatComMetadata(message, bodyText = '') {
        if (!message) return [];
        const urlOf = value => {
            if (typeof value === 'string') return /^https?:\/\//i.test(value) ? value : '';
            if (!value || typeof value !== 'object') return '';
            const direct = value.url || value.href || value.link || value.metadata?.url;
            if (typeof direct === 'string' && /^https?:/i.test(direct)) return direct;
            for (const link of Array.isArray(value.links) ? value.links : []) {
                const found = typeof link === 'string' ? link : link?.url || link?.href;
                if (typeof found === 'string' && /^https?:/i.test(found)) return found;
            }
            return '';
        };
        const render = (value, field) => {
            if (value == null) return '';
            const rawName = typeof value === 'string' ? value : value.title || value.metadata?.title ||
                value.label || value.name || value.file_name || value.filename || value.alt || '';
            const name = String(rawName).replace(/\s+/g, ' ').trim().replace(/\s*\+\d+$/, '');
            if (/^\[cite(?:_start|_end)?(?::[^\]]*)?\]$/.test(name)) return '';
            const url = urlOf(value);
            if (field === 'citations' && url) {
                if (bodyText.includes(url)) return '';
                return `[${(name || url).replace(/[[\]]/g, '')}](${url})`;
            }
            if (name) return name;
            if (typeof value === 'object' && /image/i.test(String(value.type || value.content_type || ''))) return '';
            return JSON.stringify(value);
        };
        const lines = [];
        if (message.note) lines.push(String(message.note));
        for (const [field, label] of [['citations', '引用'], ['attachments', '附件'], ['process', '處理狀態']]) {
            const seen = new Set();
            const values = (Array.isArray(message[field]) ? message[field] : []).flatMap(value => {
                const text = render(value, field);
                const key = field === 'citations' ? urlOf(value) || text : text;
                if (!text || seen.has(key)) return [];
                seen.add(key);
                return [text];
            });
            if (values.length) lines.push(`${label}：${values.join('；')}`);
        }
        return lines;
    }

    function stripGeminiCiteMarkers(text) {
        let fence = null;
        return text.split('\n').map(line => {
            const marker = /^\s{0,3}(`{3,}|~{3,})(.*)$/.exec(line);
            if (fence) {
                if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim()) fence = null;
                return line;
            }
            if (marker) { fence = marker[1]; return line; }
            if (/^(?: {4}|\t)/.test(line)) return line;
            return line.replace(/((?<!`)(`+)[\s\S]*?\2(?!`))| ?\[cite(?:_start|_end)?(?::\s*[\d,\s]+)?\]/g,
                (match, code) => code || '');
        }).join('\n');
    }

    // `# User N` / `# Model N` are the only level-1 headings, so each turn folds as one unit.
    function demoteBodyH1(text) {
        let fence = null;
        return text.split('\n').map(line => {
            const marker = /^\s{0,3}(`{3,}|~{3,})(.*)$/.exec(line);
            if (fence) {
                if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim()) fence = null;
                return line;
            }
            if (marker) { fence = marker[1]; return line; }
            return /^ {0,3}# /.test(line) ? line.replace('# ', '## ') : line;
        }).join('\n');
    }

    function exportBody(message) {
        const text = String(message?.text ?? '');
        return demoteBodyH1(EXPORT_RENDERER_PROVIDER === 'gemini' ? stripGeminiCiteMarkers(text) : text);
    }

    function renderEntries(entries, options = {}) {
        let content = buildComHeader(options);
        let users = 0, models = 0;
        for (const { message, sources = [message] } of entries) {
            if (!['user', 'assistant'].includes(message.role)) throw new Error(`Unknown export role: ${message.role}`);
            const role = message.role === 'user' ? `User ${++users}` : `Model ${++models}`;
            content += `# ${role}\n\n`;
            const text = exportBody(message);
            content += text;
            const merged = { note: [...new Set(sources.map(source => source?.note).filter(Boolean))].join('\n') };
            for (const field of ['citations', 'attachments', 'process']) merged[field] = sources.flatMap(source => source?.[field] || []);
            const supplement = formatComMetadata(merged, text);
            if (supplement.length) content += '\n\n' + supplement.join('\n');
            content += '\n\n';
        }
        return content.trimEnd() + '\n';
    }

    function renderConversation(messages, options = {}) {
        return renderEntries(messages.map(message => ({ message })), {
            ...options, time: formatTimeRange(messages, options.time)
        });
    }

    // Match unique source IDs first. For unlabelled rows, preserve order and
    // prefer intact question/answer pairs over a repeated answer in another turn.
    function alignMessages(apiMessages, domMessages) {
        const prepare = (messages, source) => {
            const counts = new Map();
            const rows = messages.map(message => {
                const id = message.sourceIds?.[0];
                if (id) counts.set(id, (counts.get(id) || 0) + 1);
                const prepared = prepareComparisonMessage(message, source);
                const list = EXPORT_RENDERER_PROVIDER === 'claude' && source === 'api' && message.role === 'user'
                    ? orderedUserMarkdown(prepared.body) : message.orderedUserList;
                return { id, role: message.role, body: prepared.body, list, prepared };
            });
            for (let i = 1; i < rows.length; i++) {
                if (rows[i].role === 'assistant' && rows[i - 1].role === 'user') rows[i].question = rows[i - 1];
            }
            return { counts, rows };
        };
        const a = prepare(apiMessages, 'api'), d = prepare(domMessages, 'dom');
        const n = a.rows.length, m = d.rows.length;
        const sameBody = (x, y) => y.list != null ? x.list === y.list : x.body === y.body;
        const idWeight = 10 * (n + m + 1);
        function score(x, y) {
            if (x.role !== y.role) return 0;
            if (x.id && y.id) return x.id === y.id && a.counts.get(x.id) === 1 && d.counts.get(y.id) === 1 ? idWeight : 0;
            if ((x.id && (d.counts.has(x.id) || a.counts.get(x.id) > 1)) ||
                (y.id && (a.counts.has(y.id) || d.counts.get(y.id) > 1))) return 0;
            // A repeated answer from a missing turn is weaker evidence than the
            // same immediately preceding question. Never override a source ID.
            if (x.question?.body && y.question?.body && sameBody(x.question, y.question) &&
                (!x.question.id || !y.question.id || x.question.id === y.question.id)) {
                return sameBody(x, y) ? 7 : 6;
            }
            if (sameBody(x, y)) return x.role === 'user' ? 8 : 5;
            return 3;
        }

        // Two rolling score rows, one byte per traceback step. For very large
        // transcripts retain only ordered, unique ID matches instead of guessing.
        const pairs = new Map();
        const direct = n === m && a.rows.every((x, i) => {
            const weight = score(x, d.rows[i]);
            return weight === idWeight || (weight > 0 && sameBody(x, d.rows[i]));
        });
        if (direct) {
            for (let i = 0; i < n; i++) pairs.set(i, i);
        } else if (n * m > 16000000) {
            const positions = new Map(d.rows.map((row, i) => [row.id, i]));
            let last = -1;
            a.rows.forEach((x, i) => {
                const j = positions.get(x.id);
                if (j > last && score(x, d.rows[j]) === idWeight) {
                    pairs.set(i, j);
                    last = j;
                }
            });
        } else {
            const trace = new Uint8Array(n * m);
            let prev = new Float64Array(m + 1), curr = new Float64Array(m + 1);
            for (let i = 0; i < n; i++) {
                for (let j = 0; j < m; j++) {
                    const weight = score(a.rows[i], d.rows[j]);
                    const pair = weight && prev[j] + weight;
                    const best = Math.max(pair, prev[j + 1], curr[j]);
                    curr[j + 1] = best;
                    trace[i * m + j] = weight && best === pair ? 1 : best === prev[j + 1] ? 2 : 3;
                }
                [prev, curr] = [curr, prev];
            }
            let i = n, j = m;
            while (i && j) {
                const step = trace[(i - 1) * m + j - 1];
                if (step === 1) pairs.set(--i, --j);
                else if (step === 2) i--;
                else j--;
            }
        }
        const rows = [];
        let j = 0;
        const pageOnly = () => {
            rows.push({ kind: 'dom-only', dom: domMessages[j], domIndex: j + 1, apiIndex: null, api: null });
            j++;
        };
        for (let i = 0; i < n; i++) {
            const api = apiMessages[i], apiIndex = i + 1;
            if (!pairs.has(i)) {
                rows.push({ kind: 'api-only', api, apiIndex, dom: null, domIndex: null });
                continue;
            }
            while (j < pairs.get(i)) pageOnly();
            const x = a.rows[i], y = d.rows[j];
            const kind = !sameBody(x, y) ? 'text' : x.prepared.components?.length ? 'component' : 'match';
            rows.push({ kind, api, apiIndex, dom: domMessages[j], domIndex: j + 1,
                byId: Boolean(x.id && y.id), metadata: x.prepared });
            j++;
        }
        while (j < m) pageOnly();
        return rows;
    }

    function compareTranscripts(apiMessages, domMessages) {
        const differences = alignMessages(apiMessages, domMessages).filter(row => row.kind !== 'match');
        return { match: !differences.length, differences };
    }

    function integrateTranscripts(apiMessages, domMessages, options = {}) {
        if (EXPORT_RENDERER_PROVIDER === 'chatgpt') return integrateById(apiMessages, domMessages, options);
        const rows = alignMessages(apiMessages, domMessages);
        const differences = rows.filter(row => row.kind !== 'match');
        const entries = rows.filter(row => row.dom);
        const pending = differences.filter(row => row.api);
        const components = pending.flatMap(row => (row.metadata?.components || []).map(item =>
            ({ ...item, apiIndex: row.apiIndex, domIndex: row.domIndex })));
        const count = kind => rows.filter(row => row.kind === kind).length;
        return { rows, entries, pending, components, compared: options.apiAvailable !== false && options.domAvailable !== false,
            comparison: { match: !differences.length, differences },
            alignment: entries.some(row => row.api && !row.byId) ? 'sequence' : 'id',
            counts: { matched: count('match'), conflicts: count('text'), apiOnly: count('api-only'), domOnly: count('dom-only') } };
    }

    function buildIntegratedMarkdown(apiMessages, domMessages, options = {}) {
        const { apiAvailable = true, domAvailable = true } = options;
        const result = integrateTranscripts(apiMessages, domMessages, options);
        const incompleteReasons = [...(options.incompleteReasons || [])];
        if (options.branchConfirmed === false) incompleteReasons.push('目前分支未確認');
        if (apiAvailable && options.apiComplete === false) incompleteReasons.push('API 歷史未取完整');
        if (domAvailable && options.domComplete === false) incompleteReasons.push('DOM 歷史未取完整');
        if (!result.entries.length && result.pending.length) incompleteReasons.push('沒有頁面正文；API 內容列於文末待確認');

        // ChatGPT API text may contain non-page components. Check only direct
        // prefix loss on a single plain message, never certify body equality.
        if (result.verification) {
            result.alignment = 'id';
            for (const entry of result.entries) {
                if (entry.apiMessages?.length !== 1) continue;
                const full = String(entry.api.text ?? '').trim();
                const page = String(entry.dom.text ?? '').trim();
                if (full.length > page.length && full.startsWith(page) && !/[<>`]/.test(full)) {
                    result.verification.issues.push({ kind: 'short-body', apiIndex: entry.apiIndex, domIndex: entry.domIndex });
                    result.pending.push(entry);
                }
            }
            result.counts.pending = result.pending.length;
            result.pending.sort((a, b) => a.apiIndex - b.apiIndex);
        }
        result.incompleteReasons = [...new Set(incompleteReasons)];
        const review = result.verification ? result.verification.issues.length : !result.comparison.match;
        const layout = result.compared && result.entries.some(e => e.kind === 'match' && e.api.text !== e.dom.text);
        result.status = !apiAvailable || !domAvailable || incompleteReasons.length || !result.entries.length ? 'incomplete'
            : review ? 'review' : layout ? 'layout' : 'ok';
        const header = { ...options, incompleteReasons,
            time: formatTimeRange([apiMessages, domMessages].find(list => list.some(message => message?.time || message?.createdAt || message?.date)) || [], options.time) };
        let content = renderEntries(result.entries.map(entry => {
            const sources = entry.apiMessages || (['match', 'component'].includes(entry.kind) ? [{ ...entry.api,
                citations: entry.metadata.citations ?? entry.api.citations,
                attachments: entry.metadata.attachments ?? entry.api.attachments }] : []);
            return { message: entry.dom, sources: [...sources, entry.dom] };
        }), header);
        if (result.pending.length) {
            content += '\n## 待確認 API 內容（不屬於正式正文）\n\n';
            for (const item of result.pending) {
                const componentOnly = item.kind === 'component';
                const text = componentOnly ? item.metadata.components.map(c => c.raw).join('\n')
                    : String(item.api.visibleText ?? item.api.text ?? '');
                let fenceLength = 3;
                for (const match of text.matchAll(/`+/g)) fenceLength = Math.max(fenceLength, match[0].length + 1);
                const fence = '`'.repeat(fenceLength);
                const target = (item.domIndex ? ` · 頁面 #${item.domIndex}` : '') + (componentOnly ? ' · 未驗證元件' : '');
                content += `### 待確認 API #${item.apiIndex}（${item.api.role}）${target}\n\n${fence}text\n${text}\n${fence}\n\n`;
                const supplement = componentOnly ? [] : formatComMetadata(item.api, text);
                if (supplement.length) content += supplement.join('\n') + '\n\n';
            }
        }
        return { ...result, content: content.trimEnd() + '\n' };
    }

    function showIntegratedDialog({ id, site, title, apiCount, domCount, integration, errors = {}, notes = [], report = '', onDownload, onApi, onDom, onReport }) {
        document.getElementById(id)?.remove();
        const overlay = document.createElement('div');
        overlay.id = id;
        overlay.dataset.gycIntegrated = '';
        const style = document.createElement('style');
        style.textContent = `
[data-gyc-integrated]{position:fixed!important;inset:0!important;z-index:2147483646!important;background:rgba(8,12,18,.62);backdrop-filter:blur(6px);display:grid;place-items:center;padding:20px;box-sizing:border-box;font:14px/1.55 system-ui,sans-serif;color-scheme:light dark;color:light-dark(#20262d,#e7edf3)}
[data-gyc-integrated] *{box-sizing:border-box}
[data-gyc-integrated] .gyc-panel{width:min(620px,100%);max-height:88vh;overflow:auto;border:1px solid light-dark(#dbe1e7,#34404c);border-radius:20px;background:light-dark(#fff,#171d25);box-shadow:0 24px 80px #0005;padding:28px}
[data-gyc-integrated] .gyc-heading{display:flex;justify-content:space-between;align-items:start;gap:20px}
[data-gyc-integrated] h2{font:600 23px/1.3 system-ui;margin:4px 0 8px;letter-spacing:-.4px;color:inherit}
[data-gyc-integrated] .gyc-eyebrow{font-size:11px;font-weight:700;letter-spacing:1.5px;color:light-dark(#667281,#98a6b7)}
[data-gyc-integrated] .gyc-title{margin:0 0 22px;color:light-dark(#667281,#a7b3c2);overflow-wrap:anywhere}
[data-gyc-integrated] button{font:600 13px/1.4 system-ui;border:1px solid light-dark(#d6dee7,#3b4757);border-radius:10px;background:transparent;color:inherit;padding:10px 14px;cursor:pointer;transition:background .15s}
[data-gyc-integrated] button:hover{background:light-dark(#edf2f7,#273240)}
[data-gyc-integrated] button:focus-visible,[data-gyc-integrated] summary:focus-visible{outline:3px solid #5b94ff;outline-offset:3px}
[data-gyc-integrated] .gyc-close{padding:4px 10px;font-size:20px;border:0}
[data-gyc-integrated] .gyc-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:18px}
[data-gyc-integrated] .gyc-stat{padding:14px 16px;border:1px solid light-dark(#e3e8ef,#303c4b);border-radius:12px;color:light-dark(#6b7785,#9eacbe)}
[data-gyc-integrated] .gyc-stat strong{display:block;color:light-dark(#20262d,#f0f4f8);font-size:26px;font-weight:600;line-height:1.4}
[data-gyc-integrated] .gyc-status{padding:14px 16px;border-radius:12px;background:light-dark(#eef8f1,#16372b);color:light-dark(#21663a,#a4e5bb);margin:0 0 18px}
[data-gyc-integrated] .gyc-incomplete{background:light-dark(#fff6e6,#302a21);color:light-dark(#784609,#f5d6a3);border-left:3px solid #d39d51}
[data-gyc-integrated] .gyc-layout{background:light-dark(#e0efff,#152c4b);color:light-dark(#174486,#add3ff)}
[data-gyc-integrated] .gyc-review{background:light-dark(#fff5e5,#423019);color:light-dark(#85500c,#f5cc8f)}
[data-gyc-integrated] .gyc-status strong{display:block;margin-bottom:3px}
[data-gyc-integrated] .gyc-actions{display:flex;flex-wrap:wrap;gap:8px;margin:20px 0 0}
[data-gyc-integrated] .gyc-primary{background:light-dark(#245bc4,#89b4ff);border-color:transparent;color:light-dark(#fff,#12233f)}
[data-gyc-integrated] .gyc-primary:hover{background:light-dark(#194cae,#a9c9ff)}
[data-gyc-integrated] details{border-top:1px solid light-dark(#e3e8ef,#303c4b);padding-top:14px;margin-top:16px}
[data-gyc-integrated] summary{cursor:pointer;font-weight:600}
[data-gyc-integrated] pre{font:12px/1.65 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere;margin:12px 0 0;max-height:240px;overflow:auto;color:inherit}
[data-gyc-integrated] .gyc-subtle{color:light-dark(#667281,#a7b3c2);font-size:12px;margin:12px 0 0}
@media(max-width:480px){[data-gyc-integrated]{padding:12px}[data-gyc-integrated] .gyc-panel{padding:20px}[data-gyc-integrated] .gyc-stat{padding:10px}[data-gyc-integrated] .gyc-stat strong{font-size:22px}[data-gyc-integrated] .gyc-actions>button{flex:1 1 auto}}
`;
        const el = (tag, className, text) => {
            const node = document.createElement(tag);
            if (className) node.className = className;
            if (text !== undefined) node.textContent = text;
            return node;
        };
        const panel = el('section', 'gyc-panel');
        panel.setAttribute('role', 'dialog');
        panel.setAttribute('aria-modal', 'true');
        panel.setAttribute('aria-label', '整合匯出結果');
        const previousFocus = document.activeElement;
        const close = () => { overlay.remove(); previousFocus?.focus?.(); };
        const top = el('div', 'gyc-heading');
        const heading = el('div');
        heading.append(el('div', 'gyc-eyebrow', `AZA-Agent-Chat-Archive / ${site}`), el('h2', '', '對話已整合'));
        const closeButton = el('button', 'gyc-close', '×');
        closeButton.setAttribute('aria-label', '關閉整合匯出結果');
        closeButton.onclick = close;
        top.append(heading, closeButton);
        panel.append(top, el('p', 'gyc-title', title));
        const stats = el('div', 'gyc-stats');
        for (const [label, value] of [['API 訊息', apiCount ?? '—'], ['頁面訊息', domCount ?? '—'], ['正式正文', integration.entries.length]]) {
            const stat = el('div', 'gyc-stat', label);
            stat.append(el('strong', '', String(value)));
            stats.append(stat);
        }
        panel.append(stats);
        const unavailable = apiCount === null || domCount === null;
        const differences = integration.compared ? integration.comparison.differences.filter(row => row.kind !== 'component') : [];
        const components = integration.components || [];
        const level = integration.status || (unavailable ? 'incomplete' : differences.length ? 'review' : 'ok');
        const status = el('div', 'gyc-status gyc-' + level);
        if (['incomplete', 'review'].includes(level)) status.setAttribute('role', 'alert');
        const titles = { incomplete: '核對不完整', review: '有內容待確認', layout: '正文相符，僅呈現方式不同',
            ok: integration.verification ? '訊息 ID、角色與順序已核對' : '兩個來源的正文相符' };
        const failure = apiCount === null && domCount === null ? '未取得對話'
            : domCount === null ? '未取得頁面內容' : '未取得 API 資料';
        status.append(el('strong', '', unavailable ? failure : titles[level]));
        const summary = [];
        if (unavailable) {
            if (integration.entries.length) summary.push('可下載頁面正文，尚未核對 API。');
            else if (integration.pending.length) summary.push(`僅取得 ${integration.pending.length} 則 API 訊息，已列入待確認附錄。`);
        } else {
            if (integration.verification) summary.push('以頁面為正文，未逐字比對 API。');
            if (differences.length) {
                const { conflicts, apiOnly, domOnly } = integration.counts;
                const counts = [conflicts && '正文差異 ' + conflicts + ' 筆', apiOnly && '僅 API ' + apiOnly + ' 筆',
                    domOnly && '僅頁面 ' + domOnly + ' 筆'].filter(Boolean);
                if (counts.length) summary.push(counts.join('，') + '。');
            }
            if (components.length) summary.push(`未驗證元件標記 ${components.length} 個。`);
            if (integration.alignment === 'sequence') summary.push('部分訊息依角色與順序推定配對。');
            if (integration.incompleteReasons?.length) summary.push(integration.incompleteReasons.join('、') + '。');
            if (integration.pending.length && integration.entries.length) summary.push(`${integration.pending.length} 則 API 內容另存待確認附錄。`);
        }
        if (summary.length) status.append(el('span', '', summary.join('')));
        panel.append(status);
        if (!integration.entries.length) heading.lastChild.textContent = integration.pending.length ? '僅取得待確認 API 資料' : '未取得可匯出訊息';
        const disclosure = (label, text, open = false) => {
            const details = el('details');
            details.open = open;
            details.append(el('summary', '', label), el('pre', '', text));
            panel.append(details);
            return details;
        };
        if (Object.keys(errors).length) {
            disclosure('查看失敗原因', Object.entries(errors).map(([key, value]) =>
                key.toUpperCase() + '：' + value).join('\n'));
        }
        const actions = el('div', 'gyc-actions');
        if (EXPORT_RENDERER_PROVIDER === 'gemini') panel.append(actions);
        if (EXPORT_RENDERER_PROVIDER === 'chatgpt') {
            if (integration.verification.issues.length) {
                disclosure('查看待確認事項', integration.verification.issues.map(formatVerificationIssue).join('\n'), true);
            }
            if (integration.pending.length) {
                disclosure('待確認 API 內容（非正式正文）', integration.pending.map(item =>
                    `API #${item.apiIndex} (${item.api.role})\n${item.api.text}`
                ).join('\n\n────────────────────\n\n'));
            }
        } else if (EXPORT_RENDERER_PROVIDER === 'gemini') {
            if (components.length) disclosure('查看未驗證元件', componentReport(components));
            if (differences.length) {
                const details = disclosure('查看正文差異', '');
                const preview = details.lastChild;
                const navigation = el('div', 'gyc-actions');
                const previous = el('button', '', '上一頁');
                const next = el('button', '', '下一頁');
                const position = el('span', 'gyc-subtle');
                navigation.append(previous, position, next);
                details.append(navigation);
                let page = 0;
                const pageSize = 5;
                const render = () => {
                    const start = page * pageSize;
                    preview.textContent = differences.slice(start, start + pageSize).map((item, index) => {
                        const side = (name, message, pos) => {
                            if (!message) return `${name}：沒有此訊息`;
                            const body = prepareComparisonMessage(message, name === 'API' ? 'api' : 'dom').body;
                            return `${name} #${pos} (${message.role})\n${body.slice(0, 2000)}${body.length > 2000 ? '\n[預覽已截短；完整正文請下載比對報告]' : ''}`;
                        };
                        return `差異 ${start + index + 1}\n${side('API', item.api, item.apiIndex)}\n\n${side('DOM', item.dom, item.domIndex)}`;
                    }).join('\n\n────────────────────\n\n');
                    position.textContent = `${start + 1}–${Math.min(start + pageSize, differences.length)}／${differences.length}`;
                    previous.disabled = page === 0;
                    next.disabled = start + pageSize >= differences.length;
                    preview.scrollTop = 0;
                };
                details.addEventListener('toggle', () => { if (details.open) render(); });
                previous.onclick = () => { page--; render(); };
                next.onclick = () => { page++; render(); };
            }
        } else {
            if (differences.length) {
                const text = differences.map((item, index) => {
                    const side = (name, message, pos) => message ? `${name} #${pos} (${message.role})\n${prepareComparisonMessage(message, name === 'API' ? 'api' : 'dom').body}` : `${name}：沒有此訊息`;
                    return `差異 ${index + 1}\n${side('API', item.api, item.apiIndex)}\n\n${side('DOM', item.dom, item.domIndex)}`;
                }).join('\n\n────────────────────\n\n');
                disclosure('查看正文差異', text, true);
            }
        }
        if (notes.length || report) disclosure('來源紀錄與補充資料', [...notes,
            EXPORT_RENDERER_PROVIDER === 'gemini' ? (report ? '完整逐則內容請使用「下載比對報告」。' : '') : report].filter(Boolean).join('\n\n'));
        const add = (label, action, primary = false, target = actions) => {
            if (!action) return;
            const button = el('button', primary ? 'gyc-primary' : '', label);
            button.onclick = action;
            target.append(button);
        };
        if (integration.entries.length || integration.pending.length) add('下載整合 Markdown', onDownload, true);
        add(EXPORT_RENDERER_PROVIDER === 'chatgpt' ? '下載核對報告' : '下載比對報告', onReport);
        if (EXPORT_RENDERER_PROVIDER !== 'gemini') panel.append(actions);
        if (onApi || onDom) {
            const originals = disclosure('另存個別來源', '');
            originals.lastChild.remove();
            const row = el('div', 'gyc-actions');
            add('API 原始匯出', onApi, false, row);
            add('頁面原始匯出', onDom, false, row);
            originals.append(row);
        }
        overlay.append(style, panel);
        overlay.addEventListener('click', event => { if (event.target === overlay) close(); });
        overlay.addEventListener('keydown', event => {
            if (event.key === 'Escape') { event.preventDefault(); close(); }
            if (event.key !== 'Tab') return;
            const focusable = [...panel.querySelectorAll('button,summary')].filter(node => node.getClientRects().length);
            const first = focusable[0], last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
            else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        });
        document.body.append(overlay);
        (actions.querySelector('button') || closeButton).focus({ preventScroll: true });
    }

    function componentReport(components) {
        return components.map(item => `API #${item.apiIndex} · 頁面 #${item.domIndex}\n${item.raw}`).join('\n\n');
    }

    function buildExportReport({ site = '', apiMessages = null, domMessages = null,
        integration, errors = {}, notes = [], details = [] }) {
        const state = (name, messages) => `${name}：${messages === null
            ? `取得失敗：${errors[name.toLowerCase()] || '未取得來源'}`
            : `取得成功，${messages.length} 則`}`;
        const count = (messages, field) => {
            if (messages === null || messages.some(message => !Array.isArray(message[field]))) return '未知';
            return messages.reduce((sum, message) => sum + message[field].length, 0);
        };
        const lines = [site && `來源網站：${site}`, state('API', apiMessages), state('DOM', domMessages),
            `正式正文：${integration.entries.length} 則`].filter(Boolean);
        if (integration.status) lines.push('核對結果：' + ({ ok: '核對通過', layout: '呈現差異', review: '待確認', incomplete: '不完整' })[integration.status]);
        lines.push(...(integration.incompleteReasons || []));
        if (integration.verification) {
            lines.push(`訊息結構：${integration.verification.complete ? 'ID、角色、順序已核對' : '尚待確認'}`,
                'API／DOM 正文逐字一致性：未驗證（採 DOM 正文）',
                `待確認 API：${integration.pending.length} 則`);
        } else {
            if (integration.compared) lines.push(integration.alignment === 'sequence' ? '配對：部分依角色與順序推定' : '配對：僅使用唯一 ID 或未配對', '待確認 API：' + integration.pending.length + ' 則');
            lines.push(integration.compared
                ? `正文核對：${integration.comparison.match ? '相符' : integration.comparison.differences.every(d => d.kind === 'component') ? '其餘正文相符，元件待確認' : '有差異或未配對訊息'}`
                : '正文核對：未完成（單一來源）');
        }
        for (const [field, label] of [['citations', '引用'], ['attachments', '附件'], ['process', '處理狀態']]) {
            lines.push(`${label}：API ${count(apiMessages, field)} 項／DOM ${count(domMessages, field)} 項`);
        }
        if (integration.compared) {
            const side = (name, message, index) => message
                ? `${name} #${index} (${message.role})\n${String(message.text ?? '')}` : `${name}：沒有此訊息`;
            if (integration.components?.length) lines.push('未驗證元件\n' + componentReport(integration.components));
            for (const [index, difference] of integration.comparison.differences.filter(d => d.kind !== 'component').entries()) {
                lines.push(`差異 ${index + 1}（${difference.kind}）\n${side('API', difference.api, difference.apiIndex)}\n\n${side('DOM', difference.dom, difference.domIndex)}`);
            }
        }
        lines.push(...details.filter(Boolean), ...new Set(notes.filter(Boolean).map(String)));
        return lines.join('\n\n') + '\n';
    }

    function buildExportFilename(code, title, timestamp, debugKind = '') {
        if (!['GPT', 'CLD', 'GEM', 'Grok'].includes(code)) throw new Error(`Unknown export site code: ${code}`);
        if (!['', 'API', 'DOM', 'REPORT'].includes(debugKind)) throw new Error(`Unknown debug export kind: ${debugKind}`);
        const name = String(title || '').replace(/[<>:"/\\|?*\u0000-\u001f]/g, '').trim() || 'Chat';
        return `${code}_${name}_${timestamp}${debugKind ? `_${debugKind}` : ''}.md`;
    }
    // END GENERATED EXPORT RENDERER

    // Layout must be active even for Gemini's off-screen content-visibility:auto.
    // Keep rendered comparison text separate from the Markdown download body.
    function readDomBody(body) {
        const clone = body.cloneNode(true);
        const citations = [...clone.querySelectorAll('.source-inline-chip-container')].map(node => ({ label: node.textContent.trim() }));
        const bodyWarnings = [];
        // Product info is visible; aria-hidden only prevents duplicate narration.
        for (const grid of clone.querySelectorAll('product-grid')) {
            const rows = [...grid.querySelectorAll('[role="listitem"]')].map(card =>
                ['.product-name', '.product-price', '.merchant-name'].map(selector => card.querySelector(selector)?.textContent.trim()));
            if (!rows.length || rows.some(row => row.some(value => !value))) {
                bodyWarnings.push('部分商品卡片格式無法解析，商品文字未確認');
                continue;
            }
            const content = document.createElement('div');
            content.style.whiteSpace = 'pre-wrap';
            content.textContent = rows.flat().join('\n');
            grid.replaceWith(content);
        }
        // Preserve visible follow-up labels before removing action buttons.
        for (const button of clone.querySelectorAll('elicitations button.elicitation-item')) {
            const label = document.createElement('div');
            label.textContent = button.querySelector('.elicitation-label')?.textContent || '';
            button.replaceWith(label);
        }
        // A Gemini citation splits a sentence into inline spans. The rendered
        // clone can insert a block boundary before the punctuation even though
        // the actual text nodes are adjacent. Join only these proven fragments.
        const citedParagraphs = new Set([...clone.querySelectorAll('sources-carousel-inline, .source-inline-chip-container')]
            .map(chip => chip.closest('p')).filter(Boolean));
        clone.querySelectorAll('.source-inline-chip-container').forEach(node => node.remove());
        for (const wrapper of clone.querySelectorAll('sources-carousel-inline, source-inline-chip')) {
            if (!wrapper.textContent.trim() && !wrapper.querySelector('img, video, math')) wrapper.remove();
        }
        let joinMarker = 'GYC_CITATION_JOIN_';
        while (clone.textContent.includes(joinMarker)) joinMarker += '_';
        const readText = () => cleanContent(clone.innerText.replace(new RegExp('[ \\t]*\\n?' + joinMarker, 'g'), ''));
        for (const paragraph of citedParagraphs) {
            for (const span of paragraph.querySelectorAll(':scope > span')) {
                if (!/^[。！？：，；、]/.test(span.textContent) || span.closest('pre, code')) continue;
                let prev = span.previousSibling;
                while (prev && (prev.nodeType === 8 || (['SPAN', 'RESPONSE-ELEMENT'].includes(prev.nodeName) && !prev.textContent))) prev = prev.previousSibling;
                if (!prev || prev.nodeName !== 'SPAN' || !/\S$/.test(prev.textContent) || prev.querySelector('br')) continue;
                // Keep nested emphasis and math. Explicit newlines, br and
                // separate paragraphs are never folded.
                span.prepend(document.createTextNode(joinMarker));
                span.style.setProperty('display', 'inline', 'important');
            }
        }
        for (const math of clone.querySelectorAll('[data-math], .katex')) {
            if (!clone.contains(math)) continue;
            const tex = math.getAttribute('data-math') ?? math.querySelector('annotation[encoding="application/x-tex"]')?.textContent;
            if (tex !== undefined) math.replaceWith(document.createTextNode(mathBody(tex)));
        }
        clone.querySelectorAll('button, .code-block-decoration, .screen-reader-user-query-label, [aria-hidden="true"]').forEach(node => node.remove());
        let prefix = 'GYC_DOM_CODE_';
        while (clone.textContent.includes(prefix)) prefix += '_';
        const values = [], codeMarkdown = [];
        for (const code of clone.querySelectorAll('pre, code')) {
            if (!clone.contains(code) || (code.tagName === 'CODE' && code.closest('pre'))) continue;
            const block = code.tagName === 'PRE';
            const content = block ? code.querySelector('code') || code : code;
            const raw = content.textContent.replace(/\r\n?/g, '\n');
            const value = block ? raw.replace(/\n$/, '') : raw;
            values.push(value);
            const fence = '`'.repeat(Math.max(block ? 3 : 1, ...[...value.matchAll(/`+/g)].map(match => match[0].length + 1)));
            const language = content.className.match(/(?:^|\s)language-([\w+-]+)/)?.[1] || '';
            const pad = !block && /\S/.test(value) && /^`|`$|^ .* $/.test(value) ? ' ' : '';
            codeMarkdown.push(block ? `${fence}${language}\n${value}\n${fence}` : `${fence}${pad}${value}${pad}${fence}`);
            code.replaceWith(document.createTextNode(`${block ? '\n' : ''}${prefix}${values.length - 1}_END${block ? '\n' : ''}`));
        }
        Object.assign(clone.style, {
            position: 'fixed', left: '-10000px', top: '0', width: '800px',
            opacity: '0', pointerEvents: 'none', contentVisibility: 'visible'
        });
        document.body.append(clone);
        let comparisonBody, text;
        try {
            for (const table of clone.querySelectorAll('table')) {
                const rows = [...table.rows].map(row => [...row.cells].map(cell => cleanContent(cell.innerText)).join('\t'));
                table.replaceWith(document.createTextNode('\n' + rows.join('\n') + '\n'));
            }
            comparisonBody = readText();
            for (const node of clone.querySelectorAll('strong, b, em, i, del, s')) {
                const marker = /^(STRONG|B)$/.test(node.tagName) ? '**' : /^(DEL|S)$/.test(node.tagName) ? '~~' : '*';
                node.prepend(document.createTextNode(marker));
                node.append(document.createTextNode(marker));
            }
            const markers = new WeakMap();
            for (const item of clone.querySelectorAll('li')) {
                const list = item.parentElement;
                const marker = list.tagName === 'OL' ? `${Number(list.getAttribute('start') || 1) + [...list.children].indexOf(item)}. ` : '- ';
                markers.set(item, marker);
                let indent = '';
                for (let parent = list.closest('li'); parent; parent = parent.parentElement.closest('li')) indent += ' '.repeat(markers.get(parent).length);
                const target = item.firstElementChild?.tagName === 'P' ? item.firstElementChild : item;
                const prefix = document.createElement('span');
                prefix.style.whiteSpace = 'pre';
                prefix.textContent = indent + marker;
                target.prepend(prefix);
            }
            text = readText();
        } finally { clone.remove(); }
        codeMarkdown.forEach((value, index) => { text = text.replaceAll(`${prefix}${index}_END`, value); });
        return { text, comparisonBody, comparisonCode: { prefix, values }, citations, warnings: bodyWarnings };
    }

// Browser-only code guarded
if (typeof document !== 'undefined') {
    (function() {
        'use strict';

        // --- 參數設定 ---
        const MAX_UPWARD_LOOPS = 80;   // 向上滾動最大次數


        // 【滿速保險模式參數】
        const FAST_UPWARD_WAIT = 800;
        const FAST_SCROLL_STEP = 3000;
        const FAST_BASE_WAIT = 500;

        // --- 工具函式 (reused) ---
        function findScrollContainer() {
            let target = document.querySelector('infinite-scroller.chat-history') ||
                         document.querySelector('infinite-scroller');
            return target || document.documentElement;
        }

        function determineTitle() {
             try {
                let selectedItem = document.querySelector('mat-sidenav [aria-current="page"] .mdc-list-item__primary-text') ||
                                   document.querySelector('mat-sidenav .gds-nav-item-selected') ||
                                   document.querySelector('.gds-sidenav-list [aria-current="page"]');
                if (!selectedItem) {
                    const activeMenuBtn = document.querySelector('button.gem-conversation-actions-menu-button');
                    if (activeMenuBtn && activeMenuBtn.closest('.mat-mdc-list-item')) {
                        selectedItem = activeMenuBtn.closest('.mat-mdc-list-item');
                    }
                }
                if (selectedItem) {
                    return sanitizeFileName(selectedItem.innerText.split('\n')[0].trim());
                }
            } catch (e) {
                console.error("Exporter: 擷取標題失敗", e);
            }
            const currentLink = [...document.querySelectorAll('a[href]')].find(link =>
                link.origin === location.origin && link.pathname === location.pathname && link.textContent.trim());
            const title = currentLink?.textContent.trim() || document.title.replace(/\s*-\s*Google Gemini$/, '');
            return sanitizeFileName(title === 'Google Gemini' ? '' : title) || 'Gemini-Chat';
        }

        // --- 自訂 UI 通知與輸入框 (取代 alert 與 prompt) ---
        function showNotification(message, isError = false) {
            document.getElementById('gemini-export-toast')?.remove();
            const toast = document.createElement('div');
            toast.id = 'gemini-export-toast';
            Object.assign(toast.style, {
                position: 'fixed', top: '20px', left: '50%', transform: 'translateX(-50%)',
                background: isError ? '#d93025' : '#3c4043', color: '#fff',
                padding: '12px 24px', borderRadius: '8px', zIndex: '2147483647',
                boxShadow: '0 4px 10px rgba(0,0,0,.3)', fontSize: '14px',
                fontWeight: 'bold', maxWidth: '80vw', whiteSpace: 'pre-line'
            });
            toast.textContent = message;
            document.body.appendChild(toast);
            setTimeout(() => toast.remove(), 3000);
        }

        function showSaveModal(defaultTitle, textContent, report, onSave) {
            document.getElementById('gemini-export-modal')?.remove();
            const overlay = document.createElement('div');
            overlay.id = 'gemini-export-modal';
            Object.assign(overlay.style, {
                position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                background: 'rgba(0,0,0,0.6)', zIndex: '2147483646',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
            });
            const modal = document.createElement('div');
            Object.assign(modal.style, {
                background: '#202124', color: '#e8eaed', padding: '24px', borderRadius: '12px',
                width: 'min(90vw, 520px)', boxShadow: '0 8px 30px rgba(0,0,0,.4)',
                fontFamily: 'system-ui, -apple-system, sans-serif'
            });
            const heading = document.createElement('div');
            heading.textContent = `${report.heading || '掃描完成'}：${report.messageCount} 則訊息／${textContent.length} 字`;
            Object.assign(heading.style, { fontSize: '18px', fontWeight: '600', marginBottom: '12px' });
            const status = document.createElement('div');
            status.textContent = [report.status, report.warning].filter(Boolean).join('\n') || '未發現匯出警告';
            Object.assign(status.style, {
                padding: '9px 11px', borderRadius: '6px', fontSize: '13px',
                background: report.warning ? 'rgba(245,158,11,.13)' : 'rgba(255,255,255,.055)',
                color: report.warning ? '#fbbf24' : '#c8c8c8',
                border: report.warning ? '1px solid rgba(245,158,11,.3)' : '1px solid rgba(255,255,255,.09)',
                whiteSpace: 'pre-line', marginBottom: '14px'
            });
            const inputLabel = document.createElement('label');
            inputLabel.textContent = '檔案名稱（不含副檔名）';
            inputLabel.htmlFor = 'gemini-export-filename';
            Object.assign(inputLabel.style, { fontSize: '13px', marginBottom: '6px', opacity: '0.8', display: 'block' });
            const input = document.createElement('input');
            input.id = 'gemini-export-filename';
            input.type = 'text';
            input.value = defaultTitle;
            Object.assign(input.style, {
                width: '100%', padding: '10px 12px', fontSize: '15px',
                border: '1px solid #5f6368', borderRadius: '8px', background: '#303134',
                color: '#e8eaed', marginBottom: '20px', boxSizing: 'border-box'
            });
            const btnContainer = document.createElement('div');
            Object.assign(btnContainer.style, { display: 'flex', justifyContent: 'flex-end', gap: '10px' });
            const cancelBtn = document.createElement('button');
            cancelBtn.textContent = '取消';
            Object.assign(cancelBtn.style, {
                padding: '8px 18px', background: '#3c4043', color: '#e8eaed',
                border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px'
            });
            const saveBtn = document.createElement('button');
            saveBtn.textContent = '儲存 .md';
            Object.assign(saveBtn.style, {
                padding: '8px 18px', background: '#8ab4f8', color: '#202124',
                border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '14px'
            });
            btnContainer.appendChild(cancelBtn);
            btnContainer.appendChild(saveBtn);
            modal.appendChild(heading);
            modal.appendChild(status);
            modal.appendChild(inputLabel);
            modal.appendChild(input);
            modal.appendChild(btnContainer);
            overlay.appendChild(modal);
            document.body.appendChild(overlay);
            input.focus();
            input.select();
            cancelBtn.onclick = () => overlay.remove();
            saveBtn.onclick = () => {
                onSave(input.value.trim() || 'Untitled');
                overlay.remove();
            };
            input.addEventListener('keydown', event => {
                if (event.key === 'Enter') saveBtn.click();
                if (event.key === 'Escape') overlay.remove();
            });
            overlay.onclick = event => {
                if (event.target === overlay) overlay.remove();
            };
        }


        function visibleMessage(node, scroller) {
            if (node.closest('[hidden], [aria-hidden="true"]')) return false;
            for (let parent = node; parent && parent !== scroller; parent = parent.parentElement) {
                if (getComputedStyle(parent).display === 'none') return false;
            }
            return getComputedStyle(node).visibility !== 'hidden';
        }

        // Insert a late group beside its existing neighbours. Map.set alone
        // would leave it at the end even if the DOM later shows the full order.
        function mergeSnapshot(timeline, snapshot, warnings) {
            if (!snapshot.size) return;
            const existing = [...timeline.keys()];
            const positions = new Map(existing.map((key, i) => [key, i]));
            let cursor = 0;
            const merged = new Map();
            const pending = [];
            for (const [key, turn] of snapshot) {
                if (!positions.has(key)) {
                    pending.push([key, turn]);
                    continue;
                }
                const index = positions.get(key);
                if (index < cursor && !warnings.includes('頁面回合順序不一致，未確認完整歷史')) {
                    warnings.push('頁面回合順序不一致，未確認完整歷史');
                }
                while (cursor < index) {
                    const old = existing[cursor++];
                    if (!snapshot.has(old)) merged.set(old, timeline.get(old));
                }
                for (const [id, value] of pending) merged.set(id, value);
                pending.length = 0;
                merged.set(key, turn);
                cursor = Math.max(cursor, index + 1);
            }
            if (!cursor && timeline.size) {
                for (const [key, turn] of snapshot) timeline.set(key, turn);
                return;
            }
            for (const [key, turn] of pending) merged.set(key, turn);
            for (; cursor < existing.length; cursor++) {
                const key = existing[cursor];
                if (!snapshot.has(key)) merged.set(key, timeline.get(key));
            }
            timeline.clear();
            for (const [key, turn] of merged) timeline.set(key, turn);
        }

        function collectTurns(scroller, timeline, warnings, cache, expectedIds) {
            const snapshot = new Map();
            const current = [...scroller.querySelectorAll('user-query, model-response')];
            const nodes = current.length ? current : [...scroller.querySelectorAll('.user-query-bubble-with-background, .model-response')];
            for (const node of nodes) {
                if (!visibleMessage(node, scroller)) continue;
                const user = node.tagName === 'USER-QUERY' || node.classList.contains('user-query-bubble-with-background');
                const type = user ? 'user' : 'ai';
                const rawId = node.closest('.conversation-container')?.id;
                // Some Gemini pages omit the API prefix. Only use the expanded
                // value when the current conversation actually supplied that ID.
                const id = rawId && /^[a-f0-9]+$/i.test(rawId) && expectedIds.has('r_' + rawId)
                    ? 'r_' + rawId : rawId;
                const key = id ? `${id}:${type}` : node;
                if (snapshot.has(key)) {
                    if (!warnings.includes('同一回合有多份可見訊息，無法確認目前回答')) warnings.push('同一回合有多份可見訊息，無法確認目前回答');
                    continue;
                }
                if (!id && !warnings.includes('部分頁面訊息缺少穩定回合 ID，無法確認重掛載後的完整順序')) warnings.push('部分頁面訊息缺少穩定回合 ID，無法確認重掛載後的完整順序');
                const body = user ? node : [...node.querySelectorAll('.markdown')].find(item => visibleMessage(item, scroller));
                // Virtualized rows can keep their shell after evicting the markdown.
                // Do not replace a known answer with an empty shell on the next pass.
                if (!body && id && timeline.has(key)) {
                    snapshot.set(key, timeline.get(key));
                    continue;
                }
                const fingerprint = body?.innerHTML;
                const cached = cache.get(node);
                if (cached && cached.key === key && cached.fingerprint === fingerprint) {
                    snapshot.set(key, cached.turn);
                    continue;
                }
                let result = user ? { text: readGeminiQuery(node) }
                    : body ? readDomBody(body) : { text: '', comparisonBody: '' };
                if (!result.text) {
                    const image = user && node.querySelector('img');
                    result = { text: image ? '> [圖片]' : '> [非文字內容]', comparisonBody: '',
                        warnings: image ? [] : ['部分頁面訊息沒有可識別的文字正文'] };
                }
                const turn = { type, sourceIds: id?.startsWith('r_') ? [key] : [], ...result };
                cache.set(node, { fingerprint, key, turn });
                snapshot.set(key, turn);
            }
            mergeSnapshot(timeline, snapshot, warnings);
        }

        const delay = async ms => {
            await new Promise(resolve => setTimeout(resolve, ms));
            throwIfStopped();
        };

        // --- manual stop ---
        const MANUAL_STOP_MESSAGE = '已手動停止，未產生檔案';
        const manualStop = { depth: 0, requested: false, restore: null };

        function isManualStop(error) {
            return error?.manualStop === true;
        }

        function throwIfStopped() {
            if (!manualStop.requested) return;
            const error = new Error(MANUAL_STOP_MESSAGE);
            error.manualStop = true;
            throw error;
        }

        function beginManualStop(action) {
            if (manualStop.depth++ > 0) return;
            manualStop.requested = false;
            manualStop.restore = showStopRow(action, () => { manualStop.requested = true; });
        }

        function endManualStop() {
            if (--manualStop.depth > 0) return;
            manualStop.restore?.();
            manualStop.restore = null;
            manualStop.requested = false;
        }
        // --- end manual stop ---

        async function loadHistoryTop(scroller, btn, wait, checkScope, minimumTurns = 0) {
            let previous = '';
            let stable = 0;
            for (let pass = 0; pass < MAX_UPWARD_LOOPS; pass++) {
                checkScope?.();
                if (scroller.scrollTop <= 1) scroller.scrollTop = 1;
                scroller.scrollTop = 0;
                // Gemini's history loader listens for upward wheel intent at the
                // boundary; assigning scrollTop alone does not request older turns.
                scroller.dispatchEvent(new WheelEvent('wheel', { deltaY: -800, bubbles: true, cancelable: true }));
                await delay(wait);
                checkScope?.();
                const turns = [...scroller.querySelectorAll('.conversation-container')];
                const signature = JSON.stringify([scroller.scrollHeight, turns.map(turn => turn.id)]);
                // New history can shrink the estimated height. Height alone is not
                // evidence of exhaustion, and prepending can move the viewport.
                stable = signature === previous && scroller.scrollTop <= 1 ? stable + 1 : 0;
                previous = signature;
                btn.innerText = `載入歷史｜${turns.length} 回合`;
                if (stable >= 4 && turns.length >= minimumTurns) return;
                // A virtualized viewport may never mount all historical turns at once.
                // Continue downward after a longer stable interval, then count the union.
                if (stable >= 12 && turns.length) return;
            }
            throw new Error('歷史仍在載入，無法確認已到對話起點；未開始匯出');
        }

        async function scrollToTop(btn) {
            if (!btn) return;
            beginManualStop(btn);
            const originalText = btn.innerText;
            try {
                btn.innerText = '載入歷史…';
                const scroller = findScrollContainer();
                await loadHistoryTop(scroller, btn, FAST_UPWARD_WAIT);
                btn.innerText = '✅ 已達最頂端';
            } catch (error) {
                if (isManualStop(error)) showNotification('⏹ 已停止捲動');
                else showNotification(`❌ ${error.message}`, true);
            } finally {
                endManualStop();
                btn.innerText = originalText;
            }
        }

        // Shared download helper (extracted for reuse in DOM + API paths)
        function performDownload(finalTitle, content, debugKind = '') {
            const blob = new Blob(['\uFEFF' + content.replace(/^\uFEFF/, '')], { type: 'text/markdown;charset=utf-8' });
            const anchor = document.createElement('a');
            const url = URL.createObjectURL(blob);
            anchor.href = url;
            anchor.download = buildExportFilename('GEM', finalTitle, getTimestamp(), debugKind);
            document.body.appendChild(anchor);
            anchor.click();
            anchor.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        }

        async function processAndExport(config, btn, captureOnly = false) {
            if (!btn) return;
            beginManualStop(btn);
            const originalText = btn.innerText;
            const warnings = [];
            try {
                const scroller = findScrollContainer();
                btn.innerText = '定位起點...';
                await loadHistoryTop(scroller, btn, config.upWait, config.checkScope, config.minimumTurns);

                const timeline = new Map();
                const expectedIds = new Set(config.expectedIds);
                const cache = new WeakMap();
                collectTurns(scroller, timeline, warnings, cache, expectedIds);
                const step = Math.max(1, Math.min(config.step || 800, Math.floor((scroller.clientHeight || window.innerHeight || 800) / 2)));
                const estimated = Math.ceil((scroller.scrollHeight || 1) / step);
                const maxPasses = Math.min(5000, Math.max(100, estimated * 4 + 50));
                let bottomStable = 0;
                for (let pass = 0; pass < maxPasses; pass++) {
                    config.checkScope?.();
                    const before = scroller.scrollTop;
                    const maxTop = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
                    // A mounted window can contain complete bodies while excluding
                    // the middle of a long conversation. Skip only with ID coverage.
                    const covered = config.expectedIds?.length && config.expectedIds.every(id =>
                        timeline.has(id + ':user') && timeline.has(id + ':ai'));
                    scroller.scrollTop = covered ? maxTop : Math.min(maxTop, before + step);
                    await delay(config.baseWait);
                    collectTurns(scroller, timeline, warnings, cache, expectedIds);
                    const atBottom = scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop <= 5;
                    if (atBottom && Math.abs(scroller.scrollTop - before) < 5) bottomStable++;
                    else bottomStable = 0;
                    const percent = maxTop > 0 ? Math.min(100, Math.round(scroller.scrollTop / maxTop * 100)) : 100;
                    btn.innerText = `掃描 ${percent}%｜已存 ${timeline.size} 則`;
                    if (bottomStable >= 2) break;
                    if (pass === maxPasses - 1) warnings.push(`達到安全迴圈上限 ${maxPasses}`);
                }

                config.checkScope?.();
                if (!timeline.size) {
                    throw new Error('DOM 未找到任何對話內容');
                }

                const exportTurns = [...timeline.values()];
                for (const turn of exportTurns) {
                    for (const warning of turn.warnings || []) if (!warnings.includes(warning)) warnings.push(warning);
                }
                const captured = exportTurns.filter(turn => turn.type === 'user').length;
                if (captured < config.minimumTurns) {
                    warnings.push(`未確認完整歷史（頁面 ${captured} 回合，API ${config.minimumTurns} 回合）`);
                } else if (config.expectedIds?.some(id => timeline.has(id + ':user')) &&
                    config.expectedIds.some(id => !timeline.has(id + ':user') || !timeline.has(id + ':ai'))) {
                    warnings.push('未確認完整歷史，部分回合缺少對應的頁面問題或回答');
                }
                const out = renderGeminiApiMarkdown(exportTurns, warnings);
                if (captureOnly) return { turns: exportTurns, warnings, out };
                const title = determineTitle();
                showSaveModal(title, out, {
                    heading: '掃描完成',
                    messageCount: exportTurns.length,
                    warning: warnings.length ? `⚠️ ${warnings.join('\n')}` : '',
                    status: warnings.length ? '' : '未發現掃描斷層'
                }, finalTitle => performDownload(finalTitle, out));
            } catch (error) {
                if (captureOnly) throw error;
                if (isManualStop(error)) {
                    showNotification(`⏹ ${MANUAL_STOP_MESSAGE}`);
                } else {
                    console.error('[Gemini Exporter] 匯出失敗', error);
                    showNotification(`❌ 匯出失敗：${error.message}`, true);
                }
            } finally {
                endManualStop();
                if (!captureOnly) {
                    btn.disabled = false;
                    btn.innerText = originalText;
                }
            }
        }

        // Protocol-based API export; source warnings remain available in the report.
        async function exportViaApi(btn, captureOnly = false) {
            if (!btn) return;
            beginManualStop(btn);
            const originalText = btn.innerText;
            btn.innerText = 'API 擷取中...';
            const warnings = [];
            try {
                const { authuser } = getAuthParams();
                const app = await fetch(authuser ? `/u/${authuser}/app` : '/app', { credentials: 'include', signal: AbortSignal.timeout(30000) });
                if (!app.ok) throw new Error(`Gemini 登入頁 HTTP ${app.status}`);
                const html = await app.text();
                throwIfStopped();
                const getToken = key => html.match(new RegExp('"' + key + '":"([^"\\\\]+)"'))?.[1] || '';
                const tokens = { SNlM0e: getToken('SNlM0e'), cfb2h: getToken('cfb2h'), FdrFJe: getToken('FdrFJe') };
                if (!tokens.SNlM0e) {
                    throw new Error('無法取得 SNlM0e token，請重新整理頁面後再試');
                }
                const cid = findCurrentConversationId();
                if (!cid) {
                    throw new Error('無法取得目前對話 cid，請用正常匯出');
                }
                const history = await collectGeminiHistory(cid, tokens, authuser);
                throwIfStopped();
                const allRawTurns = history.rawTurns;
                const exhausted = history.exhausted;
                warnings.push(...history.warnings);
                if (allRawTurns.length === 0) {
                    throw new Error('未取得任何對話資料');
                }
                const parseRes = parseGeminiApiData(allRawTurns);
                warnings.push(...parseRes.parseWarnings);
                if (!exhausted) warnings.push('API 尚未確認歷史已讀取完畢');
                const parsedTurns = parseRes.turns;
                if (captureOnly) return { turns: parsedTurns, warnings, out: renderGeminiApiMarkdown(parsedTurns, warnings), exhausted };
                const title = determineTitle();
                const finalOutput = renderGeminiApiMarkdown(parsedTurns, warnings);
                showSaveModal(title, finalOutput, {
                    heading: 'API 讀取完成',
                    messageCount: parsedTurns.length,
                    warning: warnings.length ? `⚠️ ${warnings.join('\n')}` : '',
                    status: exhausted ? 'API 已回報無後續歷史；內容疑慮會另外列出。' : 'API 歷史可能尚未完整'
                }, finalTitle => performDownload(finalTitle, finalOutput));
            } catch (error) {
                if (captureOnly) throw error;
                if (manualStop.requested) return showNotification(MANUAL_STOP_MESSAGE);
                showNotification(`❌ API匯出失敗：${error.message}。可改用正常匯出。`, true);
            } finally {
                endManualStop();
                if (!captureOnly) {
                    btn.disabled = false;
                    btn.innerText = originalText;
                }
            }
        }

        function showCombinedResults(title, api, dom, errors) {
            const toMessages = result => result.turns.map(turn => ({ ...turn, role: turn.type === 'user' ? 'user' : 'assistant', text: turn.visibleText ?? turn.text, time: turn.time || turn.timestamp || turn.dateStr || turn.date || turn.createdAt }));
            const apiMessages = api ? toMessages(api) : [];
            const domMessages = dom ? toMessages(dom) : [];
            const integration = buildIntegratedMarkdown(apiMessages, domMessages, {
                apiAvailable: Boolean(api), domAvailable: Boolean(dom),
                apiComplete: api ? api.exhausted !== false : undefined,
                incompleteReasons: incompleteFromWarnings([...(api?.warnings || []), ...(dom?.warnings || [])]),
                notes: [...(api?.warnings || []).map(note => `API：${note}`), ...(dom?.warnings || []).map(note => `DOM：${note}`)],
                site: 'Gemini', url: typeof location === 'undefined' ? '' : location.href
            });
            const notes = [...(api?.warnings || []).map(note => `API：${note}`), ...(dom?.warnings || []).map(note => `DOM：${note}`)];
            const report = buildExportReport({
                site: 'Gemini', apiMessages: api ? apiMessages : null,
                domMessages: dom ? domMessages : null, integration, errors, notes
            });
            showIntegratedDialog({
                id: 'gemini-export-modal', site: 'Gemini', title,
                apiCount: api ? apiMessages.length : null, domCount: dom ? domMessages.length : null,
                integration, errors, notes, report,
                onDownload: () => performDownload(title, integration.content),
                onApi: api && (() => performDownload(title, api.out, 'API')),
                onDom: dom && (() => performDownload(title, dom.out, 'DOM')),
                onReport: () => performDownload(title, report, 'REPORT')
            });
        }

        async function exportCombined(btn) {
            if (!btn || btn.disabled) return;
            const originalText = btn.innerText;
            const scope = location.href;
            const title = determineTitle();
            let changed = false;
            const monitor = setInterval(() => { if (location.href !== scope) changed = true; }, 100);
            const checkScope = () => {
                if (changed || location.href !== scope) throw new Error('收集期間對話網址已變更，無法比對不同對話');
            };
            let api = null, dom = null;
            const errors = {};
            beginManualStop(btn);
            try {
                try {
                    api = await exportViaApi(btn, true);
                    checkScope();
                } catch (error) { api = null; errors.api = error.message || String(error); }
                throwIfStopped();
                try {
                    checkScope();
                    const questions = api?.turns.filter(turn => turn.type === 'user') || [];
                    const ids = questions.map(turn => turn.sourceIds?.[0]?.replace(/:user$/, ''));
                    const expectedIds = ids.every(id => id?.startsWith('r_')) && new Set(ids).size === ids.length ? ids : [];
                    dom = await processAndExport({
                        upWait: FAST_UPWARD_WAIT, step: FAST_SCROLL_STEP, baseWait: FAST_BASE_WAIT, checkScope,
                        minimumTurns: questions.length, expectedIds
                    }, btn, true);
                    checkScope();
                } catch (error) {
                    if (isManualStop(error)) throw error;
                    dom = null;
                    errors.dom = error.message || String(error);
                }
                showCombinedResults(title, api, dom, errors);
            } catch (error) {
                if (!isManualStop(error)) throw error;
                showNotification(`⏹ ${MANUAL_STOP_MESSAGE}`);
            } finally {
                endManualStop();
                clearInterval(monitor);
                btn.disabled = false;
                btn.innerText = originalText;
            }
        }

        function createButton() {
            if (document.getElementById('gemini-export-fab-container')) return;

            const oldContainer = document.getElementById('gemini-export-container');
            if (oldContainer) oldContainer.remove();

            const container = document.createElement('div');
            container.id = 'gemini-export-fab-container';
            Object.assign(container.style, {
                position: 'fixed',
                bottom: '30px',
                right: '30px',
                zIndex: '2147483645',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                gap: '15px'
            });

            const menu = document.createElement('div');
            menu.style.opacity = '0';
            menu.style.pointerEvents = 'none';
            const makeButton = (text, handler) => {
                const button = document.createElement('button');
                button.type = 'button';
                button.textContent = text;
                button.addEventListener('click', () => handler(button));
                return button;
            };

            const btnTop = makeButton(
                '↑  到頂端',
                button => scrollToTop(button)
            );
            const apiButton = makeButton('API 匯出', button => exportViaApi(button));
            const combinedButton = makeButton('綜合匯出', button => exportCombined(button));
            const normalButton = makeButton('正常匯出', button => processAndExport({
                upWait: FAST_UPWARD_WAIT,
                step: FAST_SCROLL_STEP, baseWait: FAST_BASE_WAIT
            }, button));
            btnTop.title = '只回到對話最頂端，不進行匯出';
            apiButton.title = '讀取 Gemini API 歷史；未確認全文時會警告';
            normalButton.title = '從頂端捲動掃描畫面，不使用 API';
            combinedButton.title = '以頁面為正文，核對 API，差異另列待確認';
            menu.append(btnTop, combinedButton, apiButton, normalButton);

            const fab = document.createElement('button');
            fab.textContent = '✦';
            fab.title = 'AZA-Agent-Chat-Archive - Gemini 1.5.4';
            fab.setAttribute('aria-label', fab.title);
            Object.assign(fab.style, {
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,.18)',
                background: 'linear-gradient(180deg, #111 0%, #030303 100%)',
                color: '#fff',
                cursor: 'pointer',
                padding: '0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '30px',
                lineHeight: '1',
                boxShadow:
                    '0 8px 22px rgba(0,0,0,.48), inset 0 1px 0 rgba(255,255,255,.08)',
                transition:
                    'transform .25s ease, border-color .16s ease, ' +
                    'box-shadow .16s ease'
            });
            fab.addEventListener('mouseenter', () => {
                fab.style.borderColor = 'rgba(255,255,255,.38)';
                fab.style.boxShadow =
                    '0 10px 28px rgba(0,0,0,.58), ' +
                    'inset 0 1px 0 rgba(255,255,255,.12)';
            });
            fab.addEventListener('mouseleave', () => {
                fab.style.borderColor = 'rgba(255,255,255,.18)';
                fab.style.boxShadow =
                    '0 8px 22px rgba(0,0,0,.48), ' +
                    'inset 0 1px 0 rgba(255,255,255,.08)';
            });

            let open = false;
            fab.addEventListener('click', () => {
                open = !open;
                fab.style.transform = open ? 'rotate(45deg)' : 'rotate(0deg)';
                menu.style.opacity = open ? '1' : '0';
                menu.style.transform =
                    open ? 'translateY(0) scale(1)' : 'translateY(20px) scale(.9)';
                menu.style.pointerEvents = open ? 'auto' : 'none';
            });

            container.append(menu, fab);
            document.body.appendChild(container);
            styleExportTools(container);
        }

        const observer = new MutationObserver(() => createButton());
        observer.observe(document.body, { childList: true, subtree: true });
        createButton();
    })();
}

// Node module.exports for pure parsers/fetch helpers (consumer edge cases use injected RPC/fetch)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        compareTranscripts,
        prepareComparisonMessage,
        renderGeminiApiMarkdown,
        parseGeminiApiData,
        parseGeminiRpc,
        geminiFetchHistory,
        collectGeminiHistory,
        cleanContent,
        readGeminiQueryLine,
        readDomBody,
        sanitizeFileName,
        integrateTranscripts,
        buildIntegratedMarkdown,
    };
}
})();
