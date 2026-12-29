#include <vector>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <algorithm>
#include <string>
#include <fstream>
#include <filesystem>
using namespace std;
const float PI=3.14159265f;
struct V {float x,y,z; V operator+(V b)const{return{x+b.x,y+b.y,z+b.z};} V operator-(V b)const{return{x-b.x,y-b.y,z-b.z};} V operator*(float s)const{return{x*s,y*s,z*s};}};
float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;} V cross(V a,V b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};} V norm(V a){return a*(1.f/max(.00001f,sqrtf(dot(a,a))));}
int sceneVariant=0; uint32_t seed=713; float rnd(){seed=1664525*seed+1013904223;return (seed>>8)/16777216.f;}
V rgb(int h){return{powf(((h>>16)&255)/255.f,2.2f),powf(((h>>8)&255)/255.f,2.2f),powf((h&255)/255.f,2.2f)};}
struct Vert{V p,n,c;}; vector<Vert> vs; vector<uint32_t> ix;
template<class F> void surface(int A,int B,F f,V color,float variation=0){
 int start=vs.size();
 for(int j=0;j<=B;j++)for(int i=0;i<=A;i++){
 float u=i*2*PI/A,v=j/(float)B; V p=f(u,v);
 V du=f(u+.0003f,v)-f(u-.0003f,v),dv=f(u,min(.99999f,v+.0003f))-f(u,max(.00001f,v-.0003f));
 V n=norm(cross(du,dv)); float k=1+variation*(rnd()-.5f);
 vs.push_back({p,n,color*k});}
 for(int j=0;j<B;j++)for(int i=0;i<A;i++){uint32_t a=start+j*(A+1)+i,b=a+1,c=a+A+1,d=c+1;ix.insert(ix.end(),{a,c,b,b,c,d});}
}
void egg(V p,V s,V col,float rough=0,int A=40,int B=20,float rot=0){
 surface(A,B,[=](float u,float v){float t=PI*(.0001f+.9998f*v),r=sinf(t);float noise=1+rough*(sinf(7*u+3*t)*.4f+cosf(13*u-7*t)*.3f+sin(19*u+11*t)*.3f)*r;
 float x=s.x*r*cosf(u)*noise,z=s.z*r*sinf(u)*noise;
 return p+V{x*cosf(rot)-z*sinf(rot),s.y*cosf(t),x*sinf(rot)+z*cosf(rot)};},col,rough*.8f);
}
void bun(float y,float height,V col,bool dome){
 surface(180,70,[=](float u,float v){
 float t=PI*v, r=sinf(t); float yy=cosf(t);
 if(dome){r=powf(max(0.f,sinf(t)),.72f); yy= yy>0 ? powf(yy,.75f): yy*.20f;}
 float k=1+.012f*sinf(9*u+v*7)+.009f*cosf(17*u-v*13);
 return V{1.14f*r*cosf(u)*k,y+height*yy,1.10f*r*sinf(u)*k};},col,.16f);
}
void burger(int type){
 V gold=rgb(0xd99546), bread=rgb(0xb96220), meat=rgb(0x67331c), lettuce=rgb(0x579524), cheese=rgb(0xffbd20);
 bun(.17,.17,gold,false);
 int layers=type!=0?1:2;
 float y=.33f;
 egg({0,y,0},{1.08f,.07f,1.04f},rgb(0xf0bd83),.03f); y+=.10f;
 for(int l=0;l<layers;l++){
 if(type==2){egg({0,y+.13f,0},{1.09f,.21f,1.06f},rgb(0xc48532),.23f,72,24);} else if(type==1){egg({0,y+.13f,0},{1.09f,.21f,1.06f},rgb(0xb56c25),.18f,72,24);}
 else {egg({0,y+.10f,0},{1.07f,.15f,1.05f},meat,.11f,80,22); for(int i=0;i<100;i++){float u=rnd()*2*PI;egg({1.01f*cosf(u),y+.10f+(rnd()-.5f)*.16f,1.0f*sinf(u)},{.045f,.035f,.043f},rgb(0x804427),.15f,8,5);}}
 y+=.25f;
 if(type!=2) surface(80,12,[=](float u,float v){float r=.03f+v*.85f;float sq=1.f/(max(fabsf(cosf(u+.45f)),fabsf(sinf(u+.45f))));r*=1+(sq-1)*v;return V{r*cosf(u),y-.10f*powf(v,5)+.025f*sin(5*u)*v,r*sinf(u)};},cheese,.04f);
 if(type==2&&sceneVariant!=2) egg({0,y,0},{1.02f,.035f,1.01f},rgb(0xf5e6bb)); y+=.04f;
 if(!((type==0&&sceneVariant==3)||(type==1&&sceneVariant==3)||(type==2&&sceneVariant==1))) surface(100,12,[=](float u,float v){float r=.04f+v*(1.10f+.10f*sin(11*u)+.06f*sin(19*u));return V{r*cosf(u),y+.05f*sin(13*u)*v+.035f*cosf(23*u+v*12)*v,r*sinf(u)};},lettuce,.32f);
 y+=.08f;
 if(type==0&&sceneVariant!=1){for(int j=0;j<3;j++){float u=j*2.1f+l*.7f;egg({.65f*cosf(u),y-.06f,.65f*sinf(u)},{.26f,.025f,.23f},rgb(0x77933b),.04f,18,8);}}
 if(type!=2&&sceneVariant!=2){for(int j=0;j<15;j++){float u=rnd()*6.28f;egg({.85f*cosf(u),y-.04f,.85f*sinf(u)},{.045f,.025f,.05f},rgb(0xf2e6ce),0,8,5);}}
 if(l<layers-1){bun(y+.06f,.10f,gold,false);y+=.17f;}
 }
 if(type==1&&sceneVariant!=1){for(int i=0;i<5;i++){float u=i*1.25f;egg({.62f*cosf(u),y+.02f,.62f*sinf(u)},{.39f,.045f,.35f},rgb(0xd94b25),.02f); } y+=.07f;}
 float by=y+.18f; bun(by,.51f,gold,true);
 for(int i=0;i<145;i++){float u=rnd()*2*PI,r=sqrtf(rnd())*.97f;float x=1.10f*r*cosf(u),z=1.06f*r*sinf(u);float h=powf(sqrtf(max(0.f,1-powf(r,2/.72f))),.75f);
 egg({x,by+.51f*h+.009f,z},{.045f,.012f,.019f},rgb(0xf5d99b),0,10,6,rnd()*PI);}
}
void nuggets(){
 for(int i=0;i<6;i++){float x=(i%3-1)*.76f+(rnd()-.5f)*.1f,z=(i/3-.5f)*.85f;egg({x,.23f+rnd()*.08f,z},{.43f,.25f,.37f},rgb(0xd58c34),.21f,52,22,rnd());}
 egg({1.02f,.12f,.92f},{.35f,.13f,.35f},rgb(0xdecaa7),0,32,12);
 V sauce=sceneVariant==1?rgb(0xc69c37):sceneVariant==2?rgb(0xb94a29):rgb(0x65301a);
 egg({1.02f,.21f,.92f},{.29f,.035f,.29f},sauce,0,32,10);
}
void cup(bool ice){
 V c=ice?rgb(0xf2e5ce):(sceneVariant==2?rgb(0x3278a0):sceneVariant==1?rgb(0x721d23):rgb(0xa51b20));
 surface(64,12,[](float u,float v){float r=.60f+.22f*v;return V{r*cosf(u),.08f+1.65f*v,r*sinf(u)};},c);
 for(int j=0;j<3;j++)egg({0,.10f+j*.78f,0},{.61f+j*.10f,.035f,.61f+j*.10f},c,0,40,6);
 if(ice){egg({0,1.74f,0},{.77f,.22f,.77f},rgb(0xffe9b5),.05f);for(int i=0;i<4;i++)egg({0,1.82f+i*.17f,0},{.64f-i*.13f,.22f,.64f-i*.13f},rgb(0xffedc9),.07f);for(int i=0;i<45;i++){float a=rnd()*6.28f,r=rnd()*.65f;egg({r*cosf(a),1.88f+(1-r)*.25f,r*sinf(a)},{.055f,.04f,.055f},(sceneVariant==1?rgb(0x9e3626):sceneVariant==2?rgb(0x58341e):rgb(0x744123)),.1f,8,5);}}
 else {surface(80,4,[](float u,float v){float h=.73f+.19f*sin(u*2)+v*.12f;float r=.60f+.22f*((h-.08f)/1.65f)+.006f;return V{r*cosf(u),h,r*sinf(u)};},rgb(0xf4e7d5)); egg({0,1.73f,0},{.82f,.075f,.82f},rgb(0xe9d9bc));}
}
void fries(){
 for(int i=0;i<24;i++){float x=(rnd()-.5f)*1.35f,z=(rnd()-.5f)*.72f,h=.65f+rnd()*.55f;egg({x,.75f+h*.5f,z},{.095f,h*.55f,.095f},rgb(0xf4b83d),.015f,8,6);}
 egg({0,.52f,0},{.79f,.65f,.47f},rgb(0xc52225),0,40,20);
}

uint32_t crc(const vector<uint8_t>& a){uint32_t c=~0u;for(auto b:a){c^=b;for(int j=0;j<8;j++)c=(c>>1)^((c&1)?0xedb88320u:0);}return ~c;}
void be(vector<uint8_t>& a,uint32_t n){a.push_back(n>>24);a.push_back(n>>16);a.push_back(n>>8);a.push_back(n);}
void chunk(vector<uint8_t>& o,const char* t,vector<uint8_t> d){be(o,d.size());vector<uint8_t> c(t,t+4);c.insert(c.end(),d.begin(),d.end());o.insert(o.end(),c.begin(),c.end());be(o,crc(c));}
void png(string path,int w,int h,vector<uint8_t> pix){
 vector<uint8_t> raw;for(int y=0;y<h;y++){raw.push_back(0);raw.insert(raw.end(),pix.begin()+y*w*4,pix.begin()+(y+1)*w*4);}
 vector<uint8_t> z={0x78,0x01};uint32_t a=1,b=0;for(auto c:raw){a=(a+c)%65521;b=(b+a)%65521;}
 for(size_t i=0;i<raw.size();){int n=min((size_t)65535,raw.size()-i);z.push_back(i+n==raw.size()?1:0);z.push_back(n);z.push_back(n>>8);z.push_back(~n);z.push_back((~n)>>8);z.insert(z.end(),raw.begin()+i,raw.begin()+i+n);i+=n;}be(z,(b<<16)|a);
 vector<uint8_t> out={137,80,78,71,13,10,26,10},hdr;be(hdr,w);be(hdr,h);hdr.insert(hdr.end(),{8,6,0,0,0});chunk(out,"IHDR",hdr);chunk(out,"IDAT",z);chunk(out,"IEND",{});ofstream f(path,ios::binary);f.write((char*)out.data(),out.size());
}
void render(string name,float yaw,float pitch){
 int W=720,H=520; vector<float> depth(W*H,-1e9f);vector<uint8_t> pix(W*H*4,0);
 V right={cosf(yaw),0,-sinf(yaw)}, up={-sinf(yaw)*sinf(pitch),cosf(pitch),-cosf(yaw)*sinf(pitch)}, front={sinf(yaw)*cosf(pitch),sinf(pitch),cosf(yaw)*cosf(pitch)};
 V light=norm({-.45f,.85f,.65f});float scale=H/3.25f;
 struct P{float x,y,z;V n,c;};vector<P> ps;for(auto v:vs){V p=v.p-V{0, .88f,0};ps.push_back({W*.5f+dot(p,right)*scale,H*.52f-dot(p,up)*scale,dot(p,front),v.n,v.c});}
 for(size_t i=0;i<ix.size();i+=3){P a=ps[ix[i]],b=ps[ix[i+1]],c=ps[ix[i+2]];float den=(b.y-c.y)*(a.x-c.x)+(c.x-b.x)*(a.y-c.y);if(fabsf(den)<.0001f)continue;
 int x0=max(0,(int)floorf(min({a.x,b.x,c.x}))),x1=min(W-1,(int)ceilf(max({a.x,b.x,c.x}))),y0=max(0,(int)floorf(min({a.y,b.y,c.y}))),y1=min(H-1,(int)ceilf(max({a.y,b.y,c.y})));
 for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){float s=((b.y-c.y)*(x+.5f-c.x)+(c.x-b.x)*(y+.5f-c.y))/den,t=((c.y-a.y)*(x+.5f-c.x)+(a.x-c.x)*(y+.5f-c.y))/den,q=1-s-t;if(s<0||t<0||q<0)continue;float z=s*a.z+t*b.z+q*c.z;int k=y*W+x;if(z<=depth[k])continue;depth[k]=z;V n=norm(a.n*s+b.n*t+c.n*q),col=a.c*s+b.c*t+c.c*q;float l=.38f+.62f*max(0.f,dot(n,light));V halfv=norm(light+front);float spec=.12f*powf(max(0.f,dot(n,halfv)),28);float vals[]={col.x*l+spec,col.y*l+spec,col.z*l+spec};for(int j=0;j<3;j++)pix[k*4+j]=(uint8_t)(255*powf(min(1.f,max(0.f,vals[j])),1/2.2f));pix[k*4+3]=255;}
 }png(name,W,H,pix);
}
void save(string name){ofstream f(name,ios::binary);uint32_t n=vs.size(),m=ix.size();f.write((char*)&n,4);f.write((char*)&m,4);f.write((char*)vs.data(),vs.size()*sizeof(Vert));f.write((char*)ix.data(),ix.size()*4);}
int main(int argc,char** argv){float yaw=argc>1?atof(argv[1]):.38f,pitch=argc>2?atof(argv[2]):.27f,cardYaw=argc>3?atof(argv[3]):.38f,cardPitch=argc>4?atof(argv[4]):.30f,sideYaw=argc>5?atof(argv[5]):1.2f,sidePitch=argc>6?atof(argv[6]):.18f;filesystem::create_directories("public/assets");
 string names[]={"bigmac","bigtasty","mcchicken","nuggets","mcflurry","coke","fries","menu"};
 int variants[]={3,3,2,2,2,1,1,2};
 for(int i=0;i<8;i++)for(sceneVariant=0;sceneVariant<=variants[i];sceneVariant++){vs.clear();ix.clear();seed=713;
 if(i<3)burger(i);else if(i==3)nuggets();else if(i==4)cup(true);else if(i==5)cup(false);else if(i==6)fries();else {burger(0); for(auto &v:vs){v.p=v.p*.65f+V{-.65f,0,.25f};} size_t k=vs.size(); fries(); for(size_t j=k;j<vs.size();j++)vs[j].p=vs[j].p*.68f+V{.45f,0,.50f}; k=vs.size(); cup(false); for(size_t j=k;j<vs.size();j++)vs[j].p=vs[j].p*.72f+V{.85f,0,-.55f};}
 if((i==5||i==6)&&sceneVariant==1)for(auto &v:vs)v.p=v.p*1.10f;
 string name=names[i]+(sceneVariant?"-"+to_string(sceneVariant):"");
 save("public/assets/"+name+".mesh");render("public/assets/"+name+".png",cardYaw,cardPitch);
 if(i<3&&sceneVariant==0)render("public/assets/"+name+"-hero.png",yaw,pitch);
 if(i==0&&sceneVariant==0)render("public/assets/bigmac-side.png",sideYaw,sidePitch);
 }return 0;
}



