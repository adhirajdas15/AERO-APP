export type Config={camIp:string;s3Ip:string;streamUrl:string;captureUrl:string};
const defaults:Config={camIp:'10.215.149.85',s3Ip:'10.215.149.67',streamUrl:'http://10.215.149.85:81/stream',captureUrl:'http://10.215.149.85/capture'};
export function getConfig():Config{try{return {...defaults,...JSON.parse(localStorage.getItem('aero-config')||'{}')}}catch{return defaults}}
export function putConfig(c:Config){localStorage.setItem('aero-config',JSON.stringify(c))}
export type Direction='forward'|'reverse'|'left'|'right'|'stop';
// Intentionally disabled until the exact AERO motor command protocol is confirmed.
export async function drive(_direction:Direction):Promise<never>{throw new Error('Motor protocol is not configured. No command was sent to the robot.');}
