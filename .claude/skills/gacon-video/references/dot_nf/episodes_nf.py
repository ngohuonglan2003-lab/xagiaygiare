# 21 tập format NF. Chạy: python3 plan_nf/episodes_nf.py  → sb_NFxx_body.js + plan_nf/eps.json
import json
Q='Wait, wait, wait your turn!'; SH='Your turn, my turn, sharing is fun!'
def q(code,kind,scene,a,b,giver,item,line1,title,cap,tt):
    A,Bn={'duck':'Duckie','frog':'Froggy'}[a],{'duck':'Duckie','frog':'Froggy'}[b]
    return dict(code=code,plot='queue',kind=kind,scene=scene,a=a,b=b,giver=giver,cover='ME FIRST!',chantWord='WAIT YOUR TURN!',
      lines=[['excited',f'Me first! Me first! {item}!'],['surprised',line1.format(A=A,B=Bn)],['playfully',Q],
             ['cheerfully',f'Little Chick goes to the back. {A}, {Bn}, then Little Chick!'],['joyful',Q+' '+Q]],title=title,cap=cap,tt=tt)
def s(code,kind,scene,a,l0,l1,l3,title,cap,tt):
    return dict(code=code,plot='share',kind=kind,scene=scene,a=a,cover='MINE!',chantWord='YOUR TURN, MY TURN!',
      lines=[['excited',l0],['surprised',l1],['playfully',SH],['cheerfully',l3],['joyful',SH+' '+SH]],title=title,cap=cap,tt=tt)
def r(code,kind,scene,cover,l0,l1,chant,cw,l3,title,cap,tt):
    return dict(code=code,plot='routine',kind=kind,scene=scene,cover=cover,chantWord=cw,
      lines=[['excited',l0],['surprised',l1],['playfully',chant],['cheerfully',l3],['joyful',chant+' '+chant]],title=title,cap=cap,tt=tt)
EPS=[
 q('NF01','icecream','meadow','duck','frog','mom','Ice cream','Oh no! {A} and {B} were waiting!',
   'Me First! Ice Cream 🍦 Wait Your Turn Song | Little Chick',"\"Me first! Me first!\" 😤🍦 Can Little Chick wait for ice cream? Sing along: Wait, wait, wait your turn! 🎶",'#takingturns #toddlerlearning #kidssongs'),
 q('NF02','cookie','playground','frog','duck','mom','Cookies','Uh-oh! {A} and {B} were in line first!',
   'Me First! Cookies 🍪 Wait Your Turn Song | Little Chick',"Cookie time! 🍪 But Little Chick cuts the line… 😤 Sing along: Wait, wait, wait your turn! 🎶",'#takingturns #toddlerlearning #kidssongs'),
 q('NF03','juice','meadow','duck','frog','mom','Apple juice','Oh no! {A} and {B} were waiting first!',
   'Me First! Apple Juice 🧃 Wait Your Turn Song | Little Chick',"Thirsty Little Chick pushes to the front! 🧃😤 Let's sing: Wait, wait, wait your turn! 🎶",'#takingturns #toddlerlearning #kidssongs'),
 q('NF04','balloon','daycare','frog','duck','owl','Red balloon','Uh-oh! {A} and {B} were waiting in line!',
   'Me First! Balloons 🎈 Wait Your Turn Song | Little Chick',"Balloons at daycare! 🎈 Little Chick wants to be first… Sing along: Wait, wait, wait your turn! 🎶",'#takingturns #daycare #kidssongs'),
 q('NF05','sticker','daycare','duck','frog','owl','Shiny sticker','Oh no! {A} and {B} were waiting first!',
   'Me First! Stickers ⭐ Wait Your Turn Song | Little Chick',"Shiny star stickers! ⭐ Who goes first? Sing along: Wait, wait, wait your turn! 🎶",'#takingturns #preschool #kidssongs'),
 q('NF06','cupcake','playroom','frog','duck','mom','Cupcake','Uh-oh! {A} and {B} were in line first!',
   'Me First! Cupcakes 🧁 Wait Your Turn Song | Little Chick',"Cupcake party! 🧁 But Little Chick jumps the line… 😤 Sing: Wait, wait, wait your turn! 🎶",'#takingturns #toddlerlearning #kidssongs'),
 q('NF07','cocoa','snow','duck','frog','mom','Hot cocoa','Oh no! {A} and {B} were waiting in the snow!',
   'Me First! Hot Cocoa ☕ Wait Your Turn Song | Little Chick',"Snowy day, hot cocoa! ☕❄️ Little Chick cuts in line… Sing: Wait, wait, wait your turn! 🎶",'#takingturns #snowday #kidssongs'),
 q('NF08','popcorn','playroom','frog','duck','mom','Popcorn','Uh-oh! {A} and {B} were waiting first!',
   'Me First! Popcorn 🍿 Wait Your Turn Song | Little Chick',"Pop, pop, popcorn! 🍿 But who was first in line? Sing: Wait, wait, wait your turn! 🎶",'#takingturns #toddlerlearning #kidssongs'),
 s('NF09','ball','playground','frog','Mine! Mine! My ball!','Oh no! Froggy wants to play too!','Little Chick rolls the ball to Froggy. Roll, roll, roll!',
   'Mine! My Ball! ⚽ Sharing Song for Toddlers | Little Chick',"\"MINE!\" 😤⚽ Little Chick won't share the ball… Sing along: Your turn, my turn, sharing is fun! 🎶",'#sharing #toddlerlearning #kidssongs'),
 s('NF10','car','playroom','duck','Mine! Mine! My red car!','Oh no! Duckie wants a turn!','Little Chick pushes the car to Duckie. Vroom, vroom!',
   'Mine! My Car! 🚗 Sharing Song for Toddlers | Little Chick',"\"My car! MINE!\" 🚗😤 Can Little Chick share? Sing: Your turn, my turn, sharing is fun! 🎶",'#sharing #toddlerlearning #kidssongs'),
 s('NF11','teddy','home','frog','Mine! Mine! My teddy!','Oh no! Froggy wants a hug too!','Little Chick gives Teddy to Froggy. Big squeeze!',
   'Mine! My Teddy! 🧸 Sharing Song for Toddlers | Little Chick',"Teddy is MINE! 🧸😤 Or… can Froggy have a hug too? Sing: Your turn, my turn, sharing is fun! 🎶",'#sharing #toddlerlearning #kidssongs'),
 s('NF12','drum','playroom','duck','Mine! Mine! My drum!','Oh no! Duckie wants to play too!','Little Chick gives Duckie a turn. Boom, boom, boom!',
   'Mine! My Drum! 🥁 Sharing Song for Toddlers | Little Chick',"Boom boom! 🥁 But the drum is MINE! 😤 Sing along: Your turn, my turn, sharing is fun! 🎶",'#sharing #toddlermusic #kidssongs'),
 s('NF13','bubbles','meadow','frog','Mine! Mine! My bubbles!','Oh no! Froggy wants to blow bubbles too!','Little Chick lets Froggy try. Pop, pop, pop!',
   'Mine! My Bubbles! 🫧 Sharing Song for Toddlers | Little Chick',"Bubbles are MINE! 🫧😤 Let's share! Sing: Your turn, my turn, sharing is fun! 🎶",'#sharing #toddlerlearning #kidssongs'),
 s('NF14','crayons','playroom','duck','Mine! Mine! All the crayons!','Oh no! Duckie wants to draw too!','Little Chick gives Duckie the blue one. Draw, draw, draw!',
   'Mine! My Crayons! 🖍️ Sharing Song for Toddlers | Little Chick',"ALL the crayons are mine! 🖍️😤 Let's share! Sing: Your turn, my turn, sharing is fun! 🎶",'#sharing #toddlerart #kidssongs'),
 r('NF15','diaper','home','NO DIAPER!','No! No! No diaper! Catch me!','Mommy has a fresh, dry diaper.','Quick, quick, diaper on!','QUICK, QUICK!','Little Chick lies down. One, two, three. All done!',
   'No Diaper! Catch Me! 🧷 Diaper Song for Toddlers | Little Chick',"The diaper change escape 🏃‍♀️🧷 Sing it together: Quick, quick, diaper on! 🎶",'#diaperchange #toddlermom #kidssongs'),
 r('NF16','brush','bathroom','NO BRUSHING!','No! No! No brushing!','Mommy has the toothbrush and yummy toothpaste.','Brush, brush, brush your teeth!','BRUSH, BRUSH!','Little Chick opens wide. Up and down, sparkle clean!',
   'No Brushing! 🪥 Brush Your Teeth Song | Little Chick',"\"NO brushing!\" 😤🪥 Sing it together at bedtime: Brush, brush, brush your teeth! 🎶",'#brushyourteeth #toddlerroutine #kidssongs'),
 r('NF17','bath','bathroom','NO BATH!','No! No! No bath!','Oh no! Little Chick is all muddy!','Scrub-a-dub, bubbles in the tub!','SCRUB-A-DUB!','Little Chick jumps in the tub. Splash, splash!',
   'No Bath! 🛁 Scrub-a-Dub Bath Song | Little Chick',"Muddy Little Chick says NO bath! 🛁😤 Sing: Scrub-a-dub, bubbles in the tub! 🎶",'#bathtime #toddlerroutine #kidssongs'),
 r('NF18','shoes','home','NO SHOES!','No! No! No shoes!','Mommy says it is time to go to the park.','Left foot, right foot, shoes on!','SHOES ON!','Little Chick sits down. Left shoe, right shoe. Done!',
   'No Shoes! 👟 Shoes On Song for Toddlers | Little Chick',"Getting out the door with a toddler 😅👟 Sing: Left foot, right foot, shoes on! 🎶",'#toddlerroutine #toddlermom #kidssongs'),
 r('NF19','wash','kitchen','NO WASHING!','No! No! No washing!','Oh no! Sticky, messy hands before lunch!','Wash, wash, wash your hands!','WASH, WASH!','Little Chick uses soap. Bubbles, rinse, all clean!',
   'No Washing! 🧼 Wash Your Hands Song | Little Chick',"Sticky hands? 🧼 Sing it before every meal: Wash, wash, wash your hands! 🎶",'#washyourhands #toddlerroutine #kidssongs'),
 r('NF20','veggies','kitchen','NO BROCCOLI!','No! No! No broccoli!','Mommy made little broccoli trees.','One little bite, yum, yum, yum!','YUM, YUM!','Little Chick tries one tiny bite. Crunch!',
   'No Broccoli! 🥦 One Little Bite Song | Little Chick',"Picky eater? 🥦 Try one little bite! Sing: One little bite, yum, yum, yum! 🎶",'#pickyeater #toddlerfood #kidssongs'),
 r('NF21','cleanup','playroom','NO CLEAN UP!','No! No! No clean up!','Oh no! Toys are everywhere!','Clean up, clean up, toys away!','CLEAN UP!','Little Chick puts the toys in the box. One, two, three!',
   'No Clean Up! 🧸 Clean Up Song for Toddlers | Little Chick',"Toys everywhere! 🧸 Make clean up fun: Clean up, clean up, toys away! 🎶",'#cleanupsong #toddlerroutine #kidssongs'),
]
lib=open('nf_lib.js').read()
import os
VL=json.load(open('plan_nf/vlen.json')) if os.path.exists('plan_nf/vlen.json') else {}
for e in EPS:
    if e['code'] in VL: e['vlen']=VL[e['code']]
for e in EPS:
    cfg={k:e[k] for k in e if k not in ('title','cap','tt')}
    open(f"sb_{e['code']}_body.js",'w').write(f"// {e['code']} · {e['title']}\nconst EP={{}};\n{lib}\nconst NFCFG={json.dumps(cfg,ensure_ascii=False)};\nnfEpisode(NFCFG);\n")
json.dump({e['code']:e for e in EPS},open('plan_nf/eps.json','w'),ensure_ascii=False,indent=1)
print(len(EPS),'tập')
