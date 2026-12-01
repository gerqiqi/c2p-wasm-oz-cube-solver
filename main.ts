import{readdirSync as R,readFileSync as F,writeFileSync as W,mkdirSync as M}from'node:fs'
import{brotliDecompressSync as B}from'node:zlib'
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,A=WebAssembly,e=new A.Instance(new A.Module(B(F(import.meta.dirname+'/s')))).exports,m=new Uint8Array(e.memory.buffer),f=e.f(),o=f+64
for(const d of R(I)){m.set(F(I+'/'+d+'/cube.txt').subarray(0,54),f);e.s();let n=o;while(m[n])n++;M(O+'/'+d,{recursive:!0});W(O+'/'+d+'/solution.txt',m.subarray(o,n))}
