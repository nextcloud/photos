import{a as n,r,d as c}from"./files-DWsipdtC.chunk.mjs";import{a as p}from"./AllowedMimes-e0gcR4WC.chunk.mjs";import{g as l}from"./DavRequest-B_oo_SdW.chunk.mjs";async function u(o,t={}){const s=`/systemtags-assigned/${o}`;return(await n.getDirectoryContents(s,{data:`<?xml version="1.0"?>
			<d:propfind  xmlns:d="DAV:"
				xmlns:oc="http://owncloud.org/ns" xmlns:nc="http://nextcloud.org/ns">
				<d:prop>
					<oc:id />
					<oc:display-name />
					<oc:user-visible />
					<oc:user-assignable />
					<oc:can-assign />
					<nc:files-assigned/>
					<nc:reference-fileid/>
				</d:prop>
			</d:propfind>`,details:!0,...t})).data.filter(e=>!!e.props?.id).map(e=>{const a={...e.props,fileid:e.props?.id};return r({...e,props:a},s)})}async function i(o,t,s){return s={headers:{method:"REPORT"},data:`<?xml version="1.0"?>
			<oc:filter-files
				xmlns:d="DAV:"
				xmlns:oc="http://owncloud.org/ns"
				xmlns:nc="http://nextcloud.org/ns"
				xmlns:ocs="http://open-collaboration-services.org/ns">
				<d:prop>
					${t}
				</d:prop>
				<oc:filter-rules>
					<oc:systemtag>${o}</oc:systemtag>
				</oc:filter-rules>
			</oc:filter-files>`,details:!0,...s},(await n.getDirectoryContents(c,s)).data}async function g(o,t={}){return(await i(o,l(),t)).map(s=>r(s)).filter(s=>s.mime&&p.indexOf(s.mime)!==-1)}async function x(o,t={}){return(await i(o,"<oc:fileid/>",t)).map(s=>Number(s.props?.fileid)).filter(s=>Number.isInteger(s))}export{u as a,x as b,g};
//# sourceMappingURL=TaggedImages-BrMpBdpR.chunk.mjs.map
