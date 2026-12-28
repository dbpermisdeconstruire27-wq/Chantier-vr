// ortho raster: args: in.bin out.raw S ; in: int nt, tex sizes; tri: 9f pos(view, xy in [0,1], z 0..1 near=1) 6f uv 1f texid 1f shade
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
int main(int c,char**v){int S=atoi(v[3]);FILE*f=fopen(v[1],"rb");int nt,ntex;fread(&nt,4,1,f);fread(&ntex,4,1,f);unsigned char*tx[8];int W[8];for(int i=0;i<ntex;i++){fread(W+i,4,1,f);tx[i]=malloc(W[i]*W[i]*3);fread(tx[i],1,W[i]*W[i]*3,f);}
float*z=malloc(S*S*4),*o=calloc(S*S*8,4);for(int i=0;i<S*S;i++)z[i]=-9;float t[26];
for(int n=0;n<nt;n++){fread(t,4,26,f);float*p=t,*u=t+9,*q=t+15;int id=t[24];float ax=p[0]*S,ay=p[1]*S,bx=p[3]*S,by=p[4]*S,cx=p[6]*S,cy=p[7]*S;float A=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);if(fabsf(A)<1e-9)continue;
int x0=floorf(fminf(ax,fminf(bx,cx))),x1=ceilf(fmaxf(ax,fmaxf(bx,cx))),y0=floorf(fminf(ay,fminf(by,cy))),y1=ceilf(fmaxf(ay,fmaxf(by,cy)));if(x0<0)x0=0;if(y0<0)y0=0;if(x1>S-1)x1=S-1;if(y1>S-1)y1=S-1;
for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){float X=x+.5f,Y=y+.5f;float w1=((X-ax)*(cy-ay)-(Y-ay)*(cx-ax))/A,w2=((bx-ax)*(Y-ay)-(by-ay)*(X-ax))/A,w0=1-w1-w2;if(w0<0||w1<0||w2<0)continue;float d=w0*p[2]+w1*p[5]+w2*p[8];int k=y*S+x;if(d<=z[k])continue;z[k]=d;float U=w0*u[0]+w1*u[2]+w2*u[4],V=w0*u[1]+w1*u[3]+w2*u[5];U-=floorf(U);V-=floorf(V);int w=W[id];int i=(int)(U*w)%w,j=(int)(V*w)%w;unsigned char*C=tx[id]+(j*w+i)*3;float nx=w0*q[0]+w1*q[3]+w2*q[6],ny=w0*q[1]+w1*q[4]+w2*q[7],nz=w0*q[2]+w1*q[5]+w2*q[8];float*O=o+k*8;for(int m=0;m<3;m++)O[m]=C[m]/255.f;O[3]=1;O[4]=nx;O[5]=ny;O[6]=nz;O[7]=d;}}
f=fopen(v[2],"wb");fwrite(o,32,S*S,f);}
