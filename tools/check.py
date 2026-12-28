"""Run-check every number quoted in the units. python3 tools/check.py"""
from math import *
g=9.8; c=1540
def p(label,val,fmt='{:.4g}'): print(f'{label}: '+fmt.format(val))
print('--U1 units'); p('T 5MHz us',1/5e6*1e6); p('lam 5MHz mm',c/5e6*1e3); p('lam 10MHz mm',c/10e6*1e3)
p('round trip 16cm us',2*0.16/c*1e6); p('us per cm',2*0.01/c*1e6); p('max PRF 16cm Hz',1/(2*0.16/c)); p('72 km/h m/s',72/3.6); p('3.2e-4 s in us',3.2e-4*1e6)
print('--U2 motion'); p('a',(1.0-0.25)/0.10); p('dist 0.6x0.3 m',0.6*0.3); p('accel area check trapezoid 0.1s',(0.25+1.0)/2*0.1)
p('avg speed 90m 60s',90/60)
print('--U3 freefall'); p('t 1.0m',sqrt(2*1.0/g)); p('v 1.0m',sqrt(2*g*1.0)); t=sqrt(2*0.9/g); p('t 0.9m',t); p('x 1.2m/s',1.2*t); p('v after 0.3s',g*0.3); p('fall 0.3s',0.5*g*0.3**2)
print('--U4 newton'); W=90*g; p('W 90kg',W); p('a',(150-60)/90); p('mu',60/W); p('moon W',90*1.62); p('W 0.3kg probe',0.3*g)
print('--U5 momentum'); v=sqrt(2*g*1.0); pm=0.3*v; p('p',pm); p('F hard 0.002',pm/0.002); p('F mat 0.02',pm/0.02); p('bounce 2m/s up dp',0.3*(v+2.0)); p('cart collision v',(90*0.5+60*0)/(150)); p('Ft 10N 0.5s',10*0.5)
print('--U6 energy'); p('KE probe',0.3*g*1.0); p('W net cart',90*2); p('v cart',sqrt(2*180/90)); p('power 150N 1m/s',150*1.0); p('acoustic 40mW 5s J',0.04*5); p('ramp 0.5m v',sqrt(2*g*0.5)); p('lift 70kg 0.3m J',70*g*0.3); p('in 2 s W',70*g*0.3/2)
print('--U7 pressure'); A=4e-4; P=3/A; p('3N Pa',P); p('3N mmHg',P/133.3); P10=10/A; p('10N mmHg',P10/133.3); p('foot 1.2m blood mmHg',1060*g*1.2/133.3); p('IV 1m mmHg',1000*g*1.0/133.3); p('hydraulic F small',1500*2/50); p('atm mmHg',101325/133.3); p('120 mmHg kPa',120*133.3/1000)
print('--U8 density'); rho=150/140; p('rho g/cm3',rho); Fb=1000*140e-6*g; Wt=0.150*g; p('Fb N',Fb); p('W N',Wt); p('apparent',Wt-Fb); p('SG',rho/1.0); p('fat 0.95 vol 200cm3 mass g',0.95*200); p('float fraction 0.95',0.95/1.0)
print('--U9 heat'); p('dT',(0.1*10)/(0.001*3600)); p('101F C',(101-32)*5/9); p('37C F',37*9/5+32); p('37C K',37+273.15); d=3*(1/1.2)**(1/3); p('bubble d',d); p('V ratio',1/1.2); p('gel warm Q 0.25kg 4186 15K',0.25*4186*15); p('charles 20->37 V ratio',(37+273.15)/(20+273.15))
print('--U10 fluids'); p('v2',0.8*4); p('dP 4v2 mmHg 4m/s',4*4**2); p('half rho v2 mmHg',0.5*1060*16/133.3); A=pi*(0.003)**2; p('A m2',A); Q=A*0.3; p('Q mL/s',Q*1e6); p('Q mL/min',Q*1e6*60); p('dP 3.2 vs 0.8 mmHg',4*(3.2**2-0.8**2)); p('r halved resistance x',2**4); p('diam 70% stenosis area remaining',0.3**2); p('v ratio 70% diam',1/0.3**2)
print('--U11 SHM'); w=sqrt(200/0.5); p('w',w); p('f',w/(2*pi)); p('T',2*pi/w); p('E',0.5*200*0.05**2); p('vmax',0.05*w); p('f 4x k',sqrt(800/0.5)/(2*pi)); p('pendulum 1m T',2*pi*sqrt(1/g)); p('f 4x m',sqrt(200/2)/(2*pi))
print('--U12 waves'); l35=c/3.5e6; l75=c/7.5e6; p('lam 3.5 mm',l35*1e3); p('lam 7.5 mm',l75*1e3); p('SPL 2cyc 3.5 mm',2*l35*1e3); p('axial res 3.5',l35*1e3); p('axial res 7.5',l75*1e3); p('air 1kHz lam m',343/1000); p('T 3.5MHz us',1/3.5e6*1e6); p('string wave 2Hz 3m/s lam',3/2)
print('--U13 sound'); p('depth 104us cm',c*104e-6/2*100); p('fat true cm',1450*104e-6/2*100); p('t for 5cm us',2*0.05/c*1e6); p('sqrt(B/rho) water 2.2e9',sqrt(2.2e9/1000)); p('air echo 1s distance',343*1/2); p('error % 1450 vs 1540',(1540-1450)/1450*100); p('bone 3.5cm thick? n/a',0)
print('--U14 standing'); p('PZT f t=0.4mm',4000/(2*0.4e-3)/1e6); p('PZT t for 10MHz mm',4000/(2*10e6)*1e3); p('matching layer 5MHz c=2000? quarter mm',2000/5e6/4*1e3); p('string f1 1.2m v=48',48/(2*1.2)); p('3rd harmonic',3*48/(2*1.2)); p('closed pipe 0.25m f1',343/(4*0.25)); p('closed pipe next',3*343/(4*0.25))
print('--U15 dB'); p('I mW/cm2',40/0.5); p('5MHz 10cm round trip dB',0.5*5*10*2); p('ratio',10**(-50/10)); p('HVL cm 5MHz',3/(0.5*5)); p('+3dB',10**0.3); p('-6dB',10**-0.6); p('60dB I W/m2',1e-12*10**6); p('3MHz 15cm rt dB',0.5*3*15*2); p('dB of ratio 1/1000',10*log10(1/1000)); p('2.5MHz 20cm rt',0.5*2.5*20*2); p('7.5MHz depth for 60dB rt cm',60/(0.5*7.5*2)); p('3MHz depth 60dB',60/(0.5*3*2))
print('--U16 reflection'); Zt=1060*1540; Za=1.2*343; Zf=950*1450; Zb=7.8e6
R=lambda a,b:((b-a)/(b+a))**2
p('Z tissue MRayl',Zt/1e6); p('Z air Rayl',Za); p('Z fat MRayl',Zf/1e6); p('R tissue-air',R(Zt,Za)); p('R fat-tissue',R(Zf,Zt)); p('R tissue-bone',R(Zt,Zb)); p('T fat-tissue',1-R(Zf,Zt))
th=degrees(asin(sin(radians(30))*1540/1450)); p('snell 30 fat->tissue',th); p('R in dB fat-tissue',10*log10(R(Zf,Zt))); p('R tissue-gel 1.5MRayl',R(Zt,1.5e6))
print('--U17 Doppler'); p('df 60',2*5e6*0.5*cos(radians(60))/c); p('df 0',2*5e6*0.5/c); p('v from 2kHz',2000*c/(2*4e6*0.5)); p('angle err 65 set 60 overest %',(cos(radians(60))/cos(radians(65))-1)*100); vt=0.8; df=2*4e6*vt*cos(radians(65))/c; p('v est',df*c/(2*4e6*cos(radians(60)))); p('nyquist 5k',5000/2); p('df v=1.2 5MHz 60',2*5e6*1.2*0.5/c); p('df 1.2 at 3MHz',2*3e6*1.2*0.5/c); p('v max PRF5k f5 60',2500*c/(2*5e6*0.5)); p('siren',700*343/(343-25)); p('siren away',700*343/(343+25)); p('90 deg',2*5e6*0.5*cos(radians(90))/c)
print('--U18 electricity'); p('I 9V 3k mA',9/3000*1e3); p('P mW',9*9/3000*1e3); p('dB 1mV/100V',20*log10(1e-3/100)); p('series 1k+2k I mA 9V',9/3000*1e3); p('parallel 1k||2k ohm',1/(1/1000+1/2000)); p('I parallel mA',9/(1/(1/1000+1/2000))*1e3); p('Q 2A 3s C',2*3); p('P 120V 2A',240); p('electrons in 1 C',1/1.602e-19)
