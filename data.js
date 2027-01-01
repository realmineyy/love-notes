// relationship data
const relationship = {
  startDate: "2025-09-15",
  anniversaryMonth: 9,
  anniversaryDay: 15
};
const messages = [
  {
    date: "2025-12-31",
    mood: "✨ Grateful",
    text: "I am so grateful to have you in my life going into this New Year! I hope you enjoy this year with me as much as I will with you! <3",
    image: "images/IMG_9065.jpeg"
  },
  {
    date: "2026-01-01",
    mood: "🤍 Worried",
    text: "Hope you're doing okay. Please talk to me if something's wrong. Love you <3",
    image: "images/IMG_9296.JPG"
  },
  {
    date: "2026-01-02",
    mood: "Chillin",
    text: "Even on quiet days, loving you feels like the easiest thing I've ever done. Thank you for being so amazing!",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-03",
    mood: "Chillin",
    text: "No matter how today looks, I'm grateful to have you in my life <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-04",
    mood: "",
    text: "I miss you a lot. We should hangout soon before I go to Atlanta. I dont even know if you read these, just know that I love you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-05",
    mood: "",
    text: "I don't need perfect days to know that I love you :)",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-06",
    mood: "",
    text: "Glad to see you today! Hopefully you enjoyed our time as much as I did <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-07",
    mood: "Hilarious",
    text: "I am dramatic... dramatically in love with you hehe <3",
    image: "images/no_image_today.jpg"
  }
  ,
  {
    date: "2026-01-08",
    mood: "Worried",
    text: "Sorry you felt bad today, just want to make sure you know I still love you! <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-09",
    mood: "Sorry",
    text: "I am not very good at words but given the opportunity and some time I can try. You are by far the most amazing thing to ever happen to me. You came in at such a perfect time in my life and brought like a calm to the storm that was my life at the time. At this point in time, you probably feel as if you can't trust me or forgive me, and for that I have no excuse. No excuse being that I have no excuse for making you feel that way when you should always feel as if you can trust me and rely on me. I am sorry that I forgot to write this message sooner, you deserve it. I really hope that you stay with me because I have no idea where I'd be without you. Sincerely, Aiden.",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-10",
    mood: "Glad",
    text: "I am glad you're still with me and I honestly can't believe that you are. I am grateful to have you and happier everyday im with you. Thank you for being in my life. I love you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-11",
    mood: "",
    text: "You are so incredibly beautiful and I am lucky to have you. I miss you tho, u should come over :) I love you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-12",
    mood: "",
    text: "I love spending time and talking with you, it brightens my day. I love you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-13",
    mood: "Happy",
    text: "You are the most beautiful and amazing girl ever! I'm so glad to have you! Love you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-14",
    mood: "",
    text: "I'm so lucky to have you in my life, I love you so much <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-15",
    mood: "",
    text: "I'm so glad you came over this morning, I love hanging out with you. Sorry for that one thing, won't happen again but figured I'd try something new. Love you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-16",
    mood: "",
    text: "I think you are beautiful and sweet and kind (sorta) and I hope you know that I will always love you, cherish you, and want the best for you. I love you so much <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-17",
    mood: "",
    text: "I'm gonna miss you a ton when I go back to college. I'm so glad i got to spend so much time with you over winter break. Love you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-18",
    mood: "",
    text: "you are the greatest thing to happen to me and im happy that youve stuck with me even with the distance, i love you",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-19",
    mood: "",
    text: "I am sorry that I haven't been keeping up with writing you like I should. I finally got it fixed on my phone so that will never happen again. I'm so glad ur in my life and I can't imagine my life without you. I love you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-20",
    mood: "",
    text: "You push me to be better every single day. I am so grateful to have you, I love you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-21",
    mood: "",
    text: "Sorry my video has been delayed, just know you're on my mind always. Love you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-22",
    mood: "",
    text: "I am writing this at 12:41 A.M. I am so sorry that you have a lot going on and I am not doing anything to help. I want you to know that I love you, care for you, and will always be on your side. Please talk to me or ask for help if you need to or just want to chat with me, I would love to talk to you about random stuff all the time. Love Always, Aiden.",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-23",
    mood: "",
    text: "I care about you so much and I am sorry that you're going through stuff but I want to be there for you always. JUst know that I am here for you if you need me, please talk to me. I love you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-24",
    mood: "",
    text: "I love you so much and I am so glad you're in my life <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-25",
    mood: "",
    text: "I'm feeling better and I hope you start to feel better too. Sorry to get you sick digitally (or however you put it), I love you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-26",
    mood: "Empty",
    text: "Couldn't find the words to write and didn't want to cheat you and make the seas rise any higher. Just know I love you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-27",
    mood: "",
    text: "You are the most beautiful and amazing woman I have ever had the pleasure of being with and I hope that never ends. I love you so much <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-28",
    mood: "",
    text: "I want to be with you for the rest of my life. I have made plenty of mistakes during our relationship but I think you are the smartest, most wonderful, kindest, most beautiful girl in the world and I know that I haven't made you feel as if that is the truth, but I promise if you'll let me I'll dedicate the rest of my life to making sure that you know how amazing you are. I love you so much, stay with me forever. Truly yours, Aiden.",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-29",
    mood: "",
    text: "I think you are the most amazing person in the world and I am so lucky to have you in my life, I love you so much <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-30",
    mood: "",
    text: "You are the best thing to ever happen to me, I love you so much <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-01-31",
    mood: "",
    text: "I am so glad to have you in ym life and I hope you stay with me forever <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-01",
    mood: "",
    text: "Happy Black History Month!! Glad to have a beautiful queen like you in my life <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-02",
    mood: "",
    text: "I hope you actually enjoy reading these. It means a lot that you actually check this every single day. I put a lot of effort into it and I can appreciate that it means something to you. I love you so much <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-03",
    mood: "",
    text: "I appreciate your support everyday and I don't think I could go a day without talking to you. I love you so much <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-04",
    mood: "",
    text: "You're the prettiest girl in the world! I love you so much! <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-05",
    mood: "",
    text: "I love how independent and strong-willed you are. I can't imagine being with anybody else. I love you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-06",
    mood: "",
    text: "I am really excited to be forgiven for my past mistakes. I'm so glad to have you in my life. I love you soooo much <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-07",
    mood: "",
    text: "I love how smart you are! I love everything about you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-08",
    mood: "",
    text: "I hope you have the most amazing life! You deserve it for being so perfect. I love you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-09",
    mood: "",
    text: "You're going to do so amazing on your ACT and you're gonna be valedictorian! I'm so proud of everything you've accomplished! I love you so much <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-10",
    mood: "",
    text: "You are the most beautiful, smartest, kindest girl in the world and I NEED you in my life. I love you so much <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-11",
    mood: "",
    text: "I can't wait to spend the rest of my life with you! I love you so much <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-12",
    mood: "",
    text: "You are so graceful and I couldn't have asked for a better partner! I love you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-13",
    mood: "",
    text: "I love you so much and I can't see my life without you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-14",
    mood: "",
    text: "Happy Valentines Day!!!",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-15",
    mood: "",
    text: "You are the most amazing woman in the world and it's almost unbelievable that you want to spend any time with me at all. I love you so much <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-16",
    mood: "",
    text: "You're so amazing and I can't wait to spend the rest of my time with you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-17",
    mood: "",
    text: "Love you tons <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-18",
    mood: "",
    text: "You are the finest girl in the world. I lowk pulled a baddie asf and I can't say that I've felt any luckier in my life. I love you so much and I'm glad your in my life <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-19",
    mood: "",
    text: "You're just so objectively fun to talk to and be around, I can't wait to spend my life with you! Love you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-20",
    mood: "",
    text: "You are the most amazing woman in the world and I love you so much <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-21",
    mood: "",
    text: "I love you so much and I am so sorry I forgot to write this until late. Sleep well, I love you so much sweet angel <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-22",
    mood: "",
    text: "Even when you're mad at me, I still love you more than life. I'm so lucky to have you and I am sorry that I do sucky things sometimes. I love you so much <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-23",
    mood: "",
    text: "Excited to spend prom with you (if you let me). It'll be a fun night fr <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-24",
    mood: "",
    text: "You are amazing and I love how independent you are <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-25",
    mood: "",
    text: "You are so smart and I am so proud of everything you have accomplished! Can't wait for many more achievements together <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-26",
    mood: "",
    text: "You are amazing and I love talking with you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-27",
    mood: "",
    text: "You are the best thing that has ever happened to me. I am so glad to have you in my life and I love you so much <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-02-28",
    mood: "",
    text: "I love you so much <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-03-01",
    mood: "",
    text: "You are literally js the best person ever <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-03-02",
    mood: "",
    text: "You are such an amazing woman and I can't wait to spend my life with you! I love you so much <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-03-03",
    mood: "",
    text: "I am so proud of you everyday! I am so grateful to have someone as amazing as you in my life! <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-03-04",
    mood: "",
    text: "IM SORRY IM SORRY IM SORRY!!!! Okay now im done with ragebait, love you bunches <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-03-05",
    mood: "",
    text: "I am like so like in love with you like its kinda amazing how like in love with you I like am <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-03-06",
    mood: "",
    text: "I hope you know that seeing your name pop up on my phone makes my day every single time :) I love you <3",
    image: ""
  },
  {
    date: "2026-03-07",
    mood: "",
    text: "You are so pretty it is actually unfair. I am not complaining at all tho :) I love you <3",
    image: ""
  },
  {
    date: "2026-03-08",
    mood: "",
    text: "You are absolutely stunning and an incredible woman. I would marry you tomorrow if you'd let me. I apologize for the break in between the last message and today's, I should've brought my macbook with me! Marry me? <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-03-09",
    mood: "",
    text: "I love you so much and I regret ever doing anything that put a strain on our relationship. I hope one day you'll be able to forgive me fully for it but until then I am dedicated to showing you every day that our relationship is worth it. I love you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-03-10",
    mood: "",
    text: "You are so amazing and I can't believe you're with me! I love you so much <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-03-11",
    mood: "",
    text: "I am so happy I met you, you make me so happy and I am so lucky to have you in my life. I love you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-03-12",
    mood: "",
    text: "Im so happy to see you tomorrow!! I love you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-03-13",
    mood: "",
    text: "You are the most amazing girl I have ever met, I hope we're together forever! I love you <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-03-14",
    mood: "",
    text: "You are the most beautiful girl in the world, and no, your sun rash doesnt change that. I love you so much <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-03-15",
    mood: "",
    text: "I am so sorry I forgot to leave a note. I just want to say how grateful I am to have such an understanding and forgiving woman like you in my life. You're honesty and grace honestly just leaves me speechless and I am so lucky. I love you so much <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-03-16",
    mood: "",
    text: "I can't wait for you to come to Ole Miss next year. We are honestly going to have the time of our lives here and I just want to see you more regularly! I love you so much <3",
    image: "images/no_image_today.jpg"
  },
  {
    date: "2026-03-17",
    mood: "",
    text: "Happy St. Patricks Day to the woman who loves her ginger. Thanks for always being there for me. I love you <3",
    image: ""
  },
  {
    date: "2026-03-18",
    mood: "",
    text: "I really hate being on a break, I want to be able to talk to you. But the yin-yang of that thought is that I also want you to have everything you want so if you want space, you're going to get it. I hope you can forgive me. I love you so much <3",
    image: ""
  },
  {
    date: "2026-03-19",
    mood: "",
    text: "I am so happy you're coming to Ole Miss next year. Like you don't even understand how excited I am. You're amazing and you're going to do amazing things in life. I love you so much <3",
    image: ""
  },
  {
    date: "2026-03-20",
    mood: "",
    text: "You are so understanding and amazing and I absolutely love being with you. I cannot wait for more good things to come! I love you <3",
    image: ""
  },
  {
    date: "2026-03-21",
    mood: "",
    text: "I am so proud of you for all that you have accomplished. The Stamps Scholarship and getting a full ride is so impressive my little Valedictorian! I love you so much baby <3",
    image: ""
  },
  {
    date: "2026-03-22",
    mood: "",
    text: "I am really happy that I get to see you tonight! happy to have you here :) I love you baby <3",
    image: ""
  },
  {
    date: "2026-03-23",
    mood: "",
    text: "I wish I could've taken you and your mom out to dinner. Sorry that you're feeling sick, I hope you feel better soon! I love you <3",
    image: ""
  },
  {
    date: "2026-03-24",
    mood: "",
    text: "Can't wait to go to prom with you. You're dress is beautiful, you look amazing! I love you baby <3",
    image: ""
  },
  {
    date: "2026-03-25",
    mood: "",
    text: "You are the only girl that I would want to spend my days with. I love being with you and I hope it never ends :) I love you so much <3",
    image: ""
  },
  {
    date: "2026-03-26",
    mood: "",
    text: "I believe that we can accomplish long distance and I hope that you chase your dreams wherever they may take you :) I love you so much <3",
    image: ""
  },
  {
    date: "2026-03-27",
    mood: "",
    text: "I love you so much and I want to be the best man, boyfriend, and friend that I can be to you. I promise I am going to be more of the man 'you get when you have sex' ;) I love you so much <3",
    image: ""
  },
  {
    date: "2026-03-28",
    mood: "",
    text: "Can't wait to see you tn, should be a lot of fun! ;) love you <3",
    image: ""
  },
  {
    date: "2026-03-29",
    mood: "",
    text: "Last night was ridiculously fun! I hope to do it again sometime :) I love you so much <3",
    image: ""
  },
  {
    date: "2026-03-30",
    mood: "",
    text: "I care about you a lot and I want you to have everything that you could ever want in life. Love you lots <3",
    image: ""
  },
  {
    date: "2026-03-31",
    mood: "",
    text: "Glad to be back together... I love you lots <3",
    image: ""
  },
  {
    date: "2026-04-01",
    mood: "",
    text: "Maybe I do hate you... HAPPY APRIL FOOLS i obviously don't hate you. Love you lots snugglebugs :) (im like cackling writing this btw)",
    image: ""
  },
  {
    date: "2026-04-02",
    mood: "",
    text: "April Fools was not fun cuz you made a bad joke. I am not enjoying the holiday anymore. Love you tho <3",
    image: ""
  },
  {
    date: "2026-04-03",
    mood: "",
    text: "Really happy to see you. Sorry for the short note, Love you tho <3",
    image: ""
  },
  {
    date: "2026-04-04",
    mood: "",
    text: "Happy Easter Eve!!! Hope you had an amazing saturday my perfect girl! :) Love you so much sweetheart <3",
    image: ""
  },
  {
    date: "2026-04-05",
    mood: "",
    text: "You are so amazing and I can't wait to spend my life with you! :) Love you so much sweetheart <3",
    image: ""
  },
  {
    date: "2026-04-06",
    mood: "",
    text: "Hope you have an amazing week my beautiful girl! You are the most amazing person ever and, even though i am funnier, ur pretty funny too ig :) Love you so much sweetheart <3",
    image: ""
  },  
  {
    date: "2026-04-07",
    mood: "",
    text: "You are perfect in every way and I can't believe you're with me sometimes :) Love you bunches darling <3",
    image: ""
  },  
  {
    date: "2026-04-08",
    mood: "",
    text: "You are so amazing and I am so proud of you in all that you have accomplished. I am always here to support you if you need me :) Love you bunches darling <3",
    image: ""
  },  
  {
    date: "2026-04-09",
    mood: "",
    text: "I am so proud of everything you do and I am so happy to call you my girlfriend. I can't wait to see what the future holds for us! <3 Love you so much",
    image: ""
  },  
  {
    date: "2026-04-10",
    mood: "",
    text: "You are the most amazing thing to ever happen to me. You're just so cool and it's utterly baffling :) LOVE YOU LOTS <3",
    image: ""
  },  
  {
    date: "2026-04-11",
    mood: "",
    text: "I just want you to know how much happier I am with you in my life. I am so glad I get to love you :) I love you <3",
    image: ""
  },
  {
    date: "2026-04-12",
    mood: "",
    text: "Missed yesterday's note, but I loved hanging out with you. I love spending time with you and I hope that we can spend our lives together (fingers crossed)! Love you so much <3",
    image: ""
  },  
  {
    date: "2026-04-13",
    mood: "",
    text: "You are the prettiest, most beautiful queen ever and I love you so much! I can't wait to see what the future has in store :) LOVE YOU LOTS <3",
    image: ""
  },  
  {
    date: "2026-04-14",
    mood: "",
    text: "You are amazing and I love you so much <3 I can't wait for prom!",
    image: ""
  },  
  {
    date: "2026-04-15",
    mood: "",
    text: "My haircut is scheduled for the morning of prom, which is a risk we will both have to take :) love you <3",
    image: ""
  },  
  {
    date: "2026-04-16",
    mood: "",
    text: "I am really excited for prom. I feel as if I continue to say this but it's true. Excited to see where the night takes us <3 love you lots!",
    image: ""
  },  
  {
    date: "2026-04-17",
    mood: "",
    text: "I had fun hanging out with you! So excited for prom <3 Love you lots !!!",
    image: ""
  },  
  {
    date: "2026-04-18",
    mood: "",
    text: "HAPPY PROMMMMM!!!!!! :) <3",
    image: ""
  },  
  {
    date: "2026-04-19",
    mood: "",
    text: "I had a lot of fun this weekend! Can't wait for much more to come for us! (P.S. You were not a lot, don't worry, I enjoyed ur presence a lot :) ) Love you lots! <3",
    image: ""
  },  
  {
    date: "2026-04-20",
    mood: "",
    text: "I am really sad to have to leave and I miss you. Hope to see you this weekend (PLEASE TAKE SATURDAY OFF AND COME VISIT ME) :)",
    image: ""
  },  
  {
    date: "2026-04-21",
    mood: "",
    text: "I can't wait to see you this weekend. We'll see who folds first and also who can get freakier cuz why not and also I know I am so its lowkey wraps for you :)",
    image: ""
  },  
  {
    date: "2026-04-22",
    mood: "",
    text: "You are the most amazing girlfriend in the world, lowkey gonna make u my wife prolly. love you <3",
    image: ""
  },  
  {
    date: "2026-04-23",
    mood: "",
    text: "You're pretty cool, I like you a lot :) love you <3",
    image: ""
  },  
  {
    date: "2026-04-24",
    mood: "",
    text: "i like u a lot",
    image: ""
  },  
  {
    date: "2026-04-25",
    mood: "",
    text: "You are one of the most amazing women i have ever had the pleasure of knowing, i love u lots <3",
    image: ""
  },  
  {
    date: "2026-04-26",
    mood: "",
    text: "You are the prettiest, funniest (sorta), most brilliant, most amazing woman in the world. I'd marry u tomorrow if you'd let me! Love you lots <3 :)",
    image: ""
  },  
  {
    date: "2026-04-27",
    mood: "",
    text: "You are pretty amazing. I was serious when I said I'd marry you, maybe not right this second, but like, give it a couple days and we can fs <3 ;)",
    image: ""
  },  
  {
    date: "2026-04-28",
    mood: "",
    text: "You are pretty & cool. I love everything there is to love about u (hint: its everything) <3 :) i love u lots <3",
    image: ""
  },  
  {
    date: "2026-04-29",
    mood: "",
    text: "I lowkey hate to write this on here, but I love our video and I want to do another one, maybe if you're down? Anyways, love you pretty girl <3",
    image: ""
  },  
  {
    date: "2026-04-30",
    mood: "",
    text: "I am like so incredibly in love with you it actually baffles the mind. Words can't express how much I want to see you right this instant. i love you so much <3",
    image: ""
  },  
  {
    date: "2026-05-01",
    mood: "",
    text: "You are literally the most amazing girl I've ever met. I am running out of things to say on here because I have said everything there is to say, so now this just serves as a reminder of how awesome you are. have fun in NYC :) i love u lots <3",
    image: ""
  },  
  {
    date: "2026-05-02",
    mood: "",
    text: "You are the most beautiful girl in the world and I fall more in love with you every single day. i love you pretty girl <3",
    image: ""
  },  
  {
    date: "2026-05-03",
    mood: "",
    text: "I appreciate your support tonight and I really needed it, i love you so much <3",
    image: ""
  },  
  {
    date: "2026-05-04",
    mood: "",
    text: "Really excited for our date this weekend. I love you so much and mortal kombat will be amazing, loved the chimp movie too <3",
    image: ""
  },  
  {
    date: "2026-05-05",
    mood: "",
    text: "You are so beautiful and so amazing and so smart, but leaving me on opened lowkey gonna make me crashout so dont do that, okay love you bye <3",
    image: ""
  },  
  {
    date: "2026-05-06",
    mood: "",
    text: "butterflies, butterflies in my tummy, excited to see my girlfriend i am, as soon as possible please darling its been so long. i love you tons <3",
    image: ""
  },  
  {
    date: "2026-05-07",
    mood: "",
    text: "you are still the most beautiful girl in every room, nobody can ever take that away from you. i love you so much <3",
    image: ""
  },  
  {
    date: "2026-05-08",
    mood: "",
    text: "*no note* i was mad",
    image: ""
  },  
  {
    date: "2026-05-09",
    mood: "",
    text: "you are pretty amazing, and somehow managed to make me slightly less mad so that's pretty chill. I love you a lot tho girlie <3 marry me?",
    image: ""
  },  
  {
    date: "2026-05-10",
    mood: "",
    text: "i will get u ur apple watch because you're so beautiful and amazing <3 i love you so much :)",
    image: ""
  },  
  {
    date: "2026-05-11",
    mood: "",
    text: "*no note* i was mad... again",
    image: ""
  },  
  {
    date: "2026-05-12",
    mood: "",
    text: "I like you even when im not inside of you so there's always that. i love you a lot <3",
    image: ""
  },  
  {
    date: "2026-05-13",
    mood: "",
    text: "I would like to hangout and watch a movie in my room tmr morning. That would be a fun thing for us to do since we dont always get my house to ourselves. Love you bunches darling <3",
    image: ""
  },  
  {
    date: "2026-05-14",
    mood: "",
    text: "You are the most beautiful girl in the world and I would love to spend the rest of my life with you <3 Love you bunches baby",
    image: ""
  },  
  {
    date: "2026-05-15",
    mood: "",
    text: "You are absolutely stunning darling, I love you soooo much <3",
    image: ""
  },  
  {
    date: "2026-05-16",
    mood: "",
    text: "Excited to see you tn ;) I'll make sure you have a good time !",
    image: ""
  },  
  {
    date: "2026-05-17",
    mood: "",
    text: "You are the most amazing girlfriend a guy could ask for and I would love to spend my future with you <3 I love you so much :)",
    image: ""
  },  
  {
    date: "2026-05-18",
    mood: "",
    text: "I love you so much and I would love to spend every waking moment with you (however unrealistic). Excited for your graduation! Bringing flowers! I Love you <3",
    image: ""
  },  
  {
    date: "2026-05-19",
    mood: "",
    text: "Super excited for your graduation speech, can't wait to see what you have cooked up! Love you so much <3",
    image: ""
  },  
  {
    date: "2026-05-20",
    mood: "",
    text: "GRADUATION DAY YAYYYY!!! Hope you're feeling good and ready to go to get done with your highschool career <3 I love you :)",
    image: ""
  },  
  {
    date: "2026-05-21",
    mood: "",
    text: "Hey beautiful, you are amazing and I loved getting ice cream with you. sorry we couldn't finish yk but hey, parks close at sundown ;) I love you so much <3",
    image: ""
  },  
  {
    date: "2026-05-22",
    mood: "",
    text: "You are the most amazing girl in the world ( even though you couldn't come over tn :( ) please come over soon :) I miss you and I love you",
    image: ""
  },  
  {
    date: "2026-05-23",
    mood: "",
    text: "I love you so much and I would love to spend the rest of my life with you. P.S. Check out the song Farmer's Daughter by Rodney Atkins, its the song I was referencing today :)",
    image: ""
  },  
  {
    date: "2026-05-24",
    mood: "",
    text: "THANK YOU SO MUCH FOR COMING TO VISIT MY FAMILY!!! THEY LOVED YOU!!! I love you so much sweetheart :)",
    image: ""
  },  
  {
    date: "2026-05-25",
    mood: "",
    text: "You are the most beautiful girl in the world and it's not even close :) I hope you feel the same way about me because I am so bonita :) I love you so much darling :)",
    image: ""
  },  
  {
    date: "2026-05-26",
    mood: "",
    text: "I love the braids (they're my favorite) I'll try being brunette more often to compensate for you being such a BADDIE ;) I love you a lot <3",
    image: ""
  },  
  {
    date: "2026-05-27",
    mood: "",
    text: "I CAN'T WAIT FOR YOU TO COME OVER FRIDAY!!! (if you come over, obviously) I would really like to try some things so lowk come over :) I love you <3",
    image: ""
  },  
  {
    date: "2026-05-28",
    mood: "",
    text: "I'm so glad you decided to come over tn <3 I had a blast! Can't wait til you're back from Huntsville! P.S. You're NOT fat, you're a skinny queen :) I love you sweetheart <3",
    image: ""
  },  
  {
    date: "2026-05-29",
    mood: "",
    text: "You are the most pretty, most beautiful, most sexy, most gorgeous, most amazing girl in the world and NOBODY should be able to tell you otherwise. I love you so much <3",
    image: ""
  },  
  {
    date: "2026-05-30",
    mood: "",
    text: "You're awesome, love you <3 (sorry this message sucks)",
    image: ""
  },  
  {
    date: "2026-05-31",
    mood: "",
    text: "You are the most amazing, beautiful girl in the world and I am so lucky to have met and been able to be with you <3 I love you so much",
    image: ""
  },  
  {
    date: "2026-06-01",
    mood: "",
    text: "I can't believe that I have known you for as long as I have, I am just so lucky and time has flown by <3 I love you so much",
    image: ""
  },  
  {
    date: "2026-06-02",
    mood: "",
    text: "You are the most amazing girl in the world and i love spending time with you! We need to hangout as soon as possible <3 I love you so much",
    image: ""
  },  
  {
    date: "2026-06-03",
    mood: "",
    text: "BEST BIRTHDAY DATE EVER!!! SORRY THE MOVIE SCARED YOU SO MUCH <3 I love you so much",
    image: ""
  },  
  {
    date: "2026-06-04",
    mood: "",
    text: "You are the prettiest girl in the world and I can't wait to spend the rest of my life with you! <3 I love you so much",
    image: ""
  },  
  {
    date: "2026-06-05",
    mood: "",
    text: "Happy to spend some time with you! Love you so much and can't wait to see you again <3",
    image: ""
  },  
  {
    date: "2026-06-06",
    mood: "",
    text: "I love you so much and I am so sorry I've been being weird, I promise I will try not to be weird anymore <3",
    image: ""
  },  
  {
    date: "2026-06-07",
    mood: "",
    text: "You are so amazing and talking to you everyday is a thing that i never want to stop doing! I love you so much <3",
    image: ""
  },  
  {
    date: "2026-06-08",
    mood: "",
    text: "We need to have sex, I want to so bad, ur just so sexy and I wanna tear u apart. Sorry this message was horny, love you <3",
    image: ""
  },  
  {
    date: "2026-06-09",
    mood: "",
    text: "Tonight was really fun, I love you so much! Maybe u need to relax and cum some and then we can have some more sex cuz honestly i never wanna stop anyways, love you <3",
    image: ""
  },  
  {
    date: "2026-06-10",
    mood: "",
    text: "I could spend an entire day doing absolutely nothing with you and still have the best day ever :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-06-11",
    mood: "",
    text: "I think we should just hangout forever. I don't see any issues with this plan :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-06-12",
    mood: "",
    text: "You are so incredibly beautiful and I am never gonna get tired of telling you that :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-06-13",
    mood: "",
    text: "I hope your day is going amazing! Just your daily reminder that you have a boyfriend who thinks the entire world of you :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-06-14",
    mood: "",
    text: "Alright, after a brief hiatus notes are back. I apologize for the delay but we were on break and I was giving it time. Anyways, I had a lot of fun last night and I can't wait to see you again. I love you so much <3",
    image: ""
  },  
  {
    date: "2026-06-15",
    mood: "",
    text: "9 MONTHS WITH YOU! I am so glad that I get to do life with you and I can't wait for all the time we have ahead of us :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-06-16",
    mood: "",
    text: "I am dedicating myself to being more open with you from now on, I love you too much to give up easily so good luck getting rid of me <3",
    image: ""
  },  
  {
    date: "2026-06-17",
    mood: "",
    text: "You are the most amazing woman in the world and I can't wait to see you after I figure out my work situation! I love you so much <3",
    image: ""
  },  
  {
    date: "2026-06-18",
    mood: "",
    text: "I am glad that we've been able to talk and start to get through our issues properly. I love you so much <3",
    image: ""
  },  
  {
    date: "2026-06-19",
    mood: "",
    text: "I cant wait until u get back from Nashville, im excited to see you again! I love you <3",
    image: ""
  },  
  {
    date: "2026-06-20",
    mood: "",
    text: "I love you so much and when you get back we are going to olive garden :) I love you so much <3",
    image: ""
  },  
  {
    date: "2026-06-21",
    mood: "",
    text: "You are the prettiest most amazing girl in the world and I can't wait to spend the rest of my life with you :) I love you so much <3",
    image: ""
  },  
  {
    date: "2026-06-22",
    mood: "",
    text: "You are so fun to hangout with and I love hanging out with you! Can't wait to see you again :) I love you so much <3",
    image: ""
  },  
  {
    date: "2026-06-23",
    mood: "",
    text: "I am so sorry I am working this much, I promise this weekend I'll make it up to you :) I love you so much <3",
    image: ""
  },  
  {
    date: "2026-06-24",
    mood: "",
    text: "Hey I miss you a lot, I can't wait to see you again :) I love you so much <3",
    image: ""
  },  
  {
    date: "2026-06-25",
    mood: "",
    text: "I can't wait to see you this weekend. WE GOING TO OLIVE GARDEN :) I love you so much <3",
    image: ""
  },  
  {
    date: "2026-06-26",
    mood: "",
    text: "Really sad that you broke up with me, maybe don't do that anymore :) I love you so much <3",
    image: ""
  },  
  {
    date: "2026-06-27",
    mood: "",
    text: "I LOVED OUR DATE TN, CAN'T WAIT TO SEE YOU AGAIN :) I love you so much <3",
    image: ""
  },  
  {
    date: "2026-06-28",
    mood: "",
    text: "Gonna miss you in Oxford, i miss you right now :) I love you so much <3",
    image: ""
  },  
  {
    date: "2026-06-29",
    mood: "",
    text: "Next time we hangout, I am talking you through some things ;) Love you <3",
    image: ""
  },  
  {
    date: "2026-06-30",
    mood: "",
    text: "I miss you so much, please find time to see me this week ;) Love you <3",
    image: ""
  },  
  {
    date: "2026-07-01",
    mood: "",
    text: "Work sucks, I miss you. I would genuinely do anything to see you rn :) I love you a lot <3",
    image: ""
  },  
  {
    date: "2026-07-02",
    mood: "",
    text: "I LOVE YOUR NEW HAIR its fucking amazing and I cant wait to get my hands in it ;) I love you a lot <3",
    image: ""
  },  
  {
    date: "2026-07-03",
    mood: "",
    text: "You are so amazing and I am so grateful to have you in my life, I can't wait to see what the future holds for us :) I love you a lot <3",
    image: ""
  },  
  {
    date: "2026-07-04",
    mood: "",
    text: "I had a great time with you, would love to see you again tmr :) I love you a lot <3",
    image: ""
  }, 
  {
    date: "2026-07-05",
    mood: "",
    text: "I love you so much and you are by far the most beautiful woman in the world <3 Love you lots",
    image: ""
  },
  {
    date: "2026-07-06",
    mood: "",
    text: "Can't wait to see you again, I love spending time with you and I absolutely adore you <3",
    image: ""
  },
  {
    date: "2026-07-07",
    mood: "",
    text: "I may actually be obsessed with you :) I love you a lot <3",
    image: ""
  },
  {
    date: "2026-07-08",
    mood: "",
    text: "I can't wait to spend the rest of my life with you :) I love you a lot <3",
    image: ""
  },
  {
    date: "2026-07-09",
    mood: "",
    text: "You are the most amazing woman in the world and I can't believe you picked me from the herd :) I love you a lot <3",
    image: ""
  },
  {
    date: "2026-07-10",
    mood: "",
    text: "I missed some days. I am so sorry I got distracted with work and there's really no excuse. I love and miss you so much while im working it actually hurts my heart. I can't wait to see you this weekend, please see me this weekend. I LOVE YOU SO MUCH <3",
    image: ""
  },
  {
    date: "2026-07-11",
    mood: "",
    text: "I loved spending time with you today, the movie was pretty good too. Can't wait to see you again :) Love you lots <3",
    image: ""
  },
  {
    date: "2026-07-12",
    mood: "",
    text: "I am super excited for our 11 month anniversary celebration (Pseudo 1 year anniversary celebration so i'll be getting you a gift) :) Love you lots <3",
    image: ""
  },
  {
    date: "2026-07-13",
    mood: "",
    text: "You are the most amazing girl in the world and I can't believe I have you in my life :) Love you lots <3",
    image: ""
  },
  {
    date: "2026-07-14",
    mood: "",
    text: "i can't wait for our fancy date in august, no prices on the menu for you darling :) Love you lots <3",
    image: ""
  },
  {
    date: "2026-07-15",
    mood: "",
    text: "i love hanging out with you and can't keep my eyes (or hands) off of you for very long :) Love you lots <3",
    image: ""
  },
  {
    date: "2026-07-16",
    mood: "",
    text: "i miss talking to you a lot and was so glad to get out of work and hear you're voice message, love you tons :) Love you lots <3",
    image: ""
  },
  {
    date: "2026-07-17",
    mood: "",
    text: "I am writing this at 4am. idek if you still check this site. if you do then you'll be reading this right now and that's something ig. idk if we are broken up or u never want to see or hear from me again but this is the only way i thought of to respect your space and give you a message. I love and care about you so much and I would hate to have a life without you. I feel as if I have caused too much heartache and pain for you to ever want to be with me, or trust me, or see me again so this is the final message I will write on this site. It will be up permanently for you to look back at if you wish as it doesn't take much to keep it online. If you're reading this, please come back to me. Anyways, enough of my rambling :) I love you so much and I hope you maybe feel the same <3",
    image: ""
  },
  {
    date: "2026-07-18",
    mood: "",
    text: "you are the most amazing girl in the world and i cant wait to go to the movies with you tomorrow :) Love you lots <3",
    image: ""
  },
  {
    date: "2026-07-19",
    mood: "",
    text: "We're basically a perfect match cuz u hate driving and i love driving so we should basically just get married how does that sound beautiful girl :) Love you lots <3",
    image: ""
  },
  {
    date: "2026-07-20",
    mood: "",
    text: "I am really excited to go shopping. Maybe you'll drive this time? HA, ik im kidding myself there, hope u found that question as funny as I did :) Love you lots <3",
    image: ""
  },
  {
    date: "2026-07-21",
    mood: "",
    text: "Gotta go get some flowers for you so that you can have fresh ones for when we build our lego flowers this weekend :) Love you lots <3",
    image: ""
  },
  {
    date: "2026-07-22",
    mood: "",
    text: "Excited to see you again this weekend. This week has been exceptionally miserable at work and seeing you before work today made it all worth it :) Love you lots <3",
    image: ""
  },
  {
    date: "2026-07-23",
    mood: "",
    text: "You are the most amazing girl in the world and I would love to spend the rest of my life with you. we would probably have a hard time keeping our hands off each other :) Love you lots <3",
    image: ""
  },
  {
    date: "2026-07-24",
    mood: "",
    text: "SO EXCITED TO COME TO YOUR HOUSE, I havent been in a bit so im excited to come over and watch a movie and build some legos (maybe im slightly autistic) :) Love you lots <3",
    image: ""
  },
  {
    date: "2026-07-25",
    mood: "",
    text: "You are so amazing and i had an awesome time at your house. You 'bothering'  me was so cute and i loved ever second of it. Cant wait to do it again :) Love you lots <3",
    image: ""
  },
  {
    date: "2026-07-26",
    mood: "",
    text: "I wish I couldve seen you today, I can't wait to see you again. Please see me on thursday and we can do whatever you want :) I love you so much <3",
    image: ""
  },
  {
    date: "2026-07-27",
    mood: "",
    text: "You are pretty cool tbh and I can't wait to see you on thursday cuz work is just not chill anymore. Miss you tons :) I love you so much <3",
    image: ""
  },
  {
    date: "2026-07-28",
    mood: "",
    text: "You are the prettiest girl in the world and I would love to spend the rest of my life with you, hope we can get engaged on Lake Como :) I love you so much <3",
    image: ""
  },
  {
    date: "2026-07-29",
    mood: "",
    text: "I can't wait to see you tomorrow and go shopping for a bit. I am miserable knowing that I won't get to see you this weekend :) I love you so much <3",
    image: ""
  },
  {
    date: "2026-07-30",
    mood: "",
    text: "Just got off work and can't wait to see you tomorrow. I will meet you there, I want to see you :) I love you so much <3",
    image: ""
  },
  {
    date: "2026-07-31",
    mood: "",
    text: "You are so amazing and i cant wait to come back to Mississippi, i wanna see you so bad rn :) I love you so much <3",
    image: ""
  },
  {
    date: "2026-08-01",
    mood: "",
    text: "I am day dreaming abt you all the time while I am here, can't get u out of my head it's starting to be a problem :) I love you so much <3",
    image: ""
  },
  {
    date: "2026-08-02",
    mood: "",
    text: "You are the most amazing woman in the world and I can't wait to see how amazing a wife and mother you'll make :) I love you so much <3",
    image: ""
  },
  {
    date: "2026-08-03",
    mood: "",
    text: "I am going to marry you one day, I swear by it :) I love you so much <3",
    image: ""
  },
  {
    date: "2026-08-04",
    mood: "",
    text: "I hate having to go back to work because it means I won't get to see you as much, I hate everything about it :) I love you so much <3",
    image: ""
  },
  {
    date: "2026-08-05",
    mood: "",
    text: "I love you so much and I can't wait to see you on Friday, I hope you have an amazing life and we can spend our lives together :) I love you so much <3",
    image: ""
  },
  {
    date: "2026-08-06",
    mood: "",
    text: "Super excited for our movie on saturday and our lunch date tomorrow! I can't wait to see you again :) I love you so much <3",
    image: ""
  },
  {
    date: "2026-08-07",
    mood: "",
    text: "I am sorry if I was a dick today, I just want to talk through things and I really hate it when anythings wrong between us so please tell me. Anyways, ur the most amazing girl in the world and I want to spend my wedding day with you so there's that :) I love you so much <3",
    image: ""
  },
  {
    date: "2026-08-08",
    mood: "",
    text: "I am sorry that I have embarassed you and I promise I will fix the issues, I am sorry that this took so long, you mean so much to me :) I love you so much <3",
    image: ""
  },
  {
    date: "2026-08-09",
    mood: "",
    text: "You are the most beautiful girl in the world and I am the luckiest man on Earth to have you in my life :) I love you so much <3",
    image: ""
  },
  {
    date: "2026-08-10",
    mood: "",
    text: "I hope you know how much I love you and its funny to me how you probably won't ever know the true scope of my love for you. Anyways, I hope you have an amazing day :) I love you <3",
    image: ""
  },
  {
    date: "2026-08-11",
    mood: "",
    text: "I am very annoyed about having to work so much these last 2 weeks. I wish I would've told her that I move in earlier so I could stop :) I love you so much <3",
    image: ""
  },
  {
    date: "2026-08-12",
    mood: "",
    text: "I hope you enjoy taking your hair down, I am excited to see what you do with it :) I love you pretty girl <3",
    image: ""
  },
  {
    date: "2026-08-13",
    mood: "",
    text: "I miss you so much and I wanna see you so bad right now. Like it's actually horrible I want to see you like its getting worse I miss you a lot please come see me :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-08-14",
    mood: "",
    text: "I can't wait for our date, I love hanging out with you so much and I am so excited to see you!! :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-08-15",
    mood: "",
    text: "I had so much fun on our date tonight (even though you cried) I LOVE YOUR GIFT, it is so sweet and I will read them when I am sad to make me un-sad. Thanks so much, you are the best girlfriend in the world. Just to clarify, this is not sarcastic. I mean it and I do love the cards they are amazing and I will cherish them until I am dead, I promise :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-08-16",
    mood: "",
    text: "I loved all of the cards, I hate that you think I don't like them, I fucking love them. They're so amazingly thoughtful and sentimental and I would never damage them or throw them away or do anything other than read them and tear up :) I love you so much Genesis <3",
    image: ""
  },
  {
    date: "2026-08-17",
    mood: "",
    text: "I can't wait to see you tomorrow and I am so excited to possibly get some alone time with you, hopefully... :) I love you so much Genesis <3",
    image: ""
  },
  {
    date: "2026-08-18",
    mood: "",
    text: "I am so excited to see you on thursday. I feel like everytime I see you, I just get sad when I have to leave and then im left waiting until the next time I can see you... anyways, you're really sexy, that's a word i should use more to describe you. Also, I love how amazingly brilliant you are. See you thursday  :) I love you so much Genesis <3",
    image: ""
  },
  {
    date: "2026-08-19",
    mood: "",
    text: "You are the most beautiful and brilliant and cunning girl in the world. I am so glad to have you in my life and you make me better every single day :) I love you so much Genesis <3",
    image: ""
  },
  {
    date: "2026-08-20",
    mood: "",
    text: "It's thundering outside and it's because God knows I am in a sad mood so he's giving me some white noise to help me go to sleep. I am going to miss you a lot Genesis, a month can't pass soon enough :) I love you so much Genesis <3",
    image: ""
  },
  {
    date: "2026-08-21",
    mood: "",
    text: "I miss you already and I can't wait to see you next month. Mostly just fucking around with friends to kill time until I can see you again :) I love you so much Genesis <3",
    image: ""
  },
  {
    date: "2026-08-22",
    mood: "",
    text: "I hope you have a good time at the bar. I hope you have a good experience and enjoy going out :) I love you so much Genesis <3",
    image: ""
  },
  {
    date: "2026-08-23",
    mood: "",
    text: "You are the most amazing girlfriend in the world and I cant believe I get to be with you (even if its long distance) and I can't wait to see you next month :) Love you Genesis <3",
    image: ""
  },
  {
    date: "2026-08-24",
    mood: "",
    text: "When I wake up in the morning, I miss you. I think of waking up next to you and dream of what my life could be like in the future with you. When I am eating my breakfast, I daydream of making you breakfast in the morning in the kitchen after a long night together. When I get to class, I wish that you were there with me, and I start to miss you now that you're in a different state than me. When I get home from a long day, I wish that you were there with me just to sit and talk with because I miss the comfort of your voice and presence. When I am making dinner, I wish that you were there with me so I could cook for you and make a delicious meal to enjoy together with our family. When I am laying down at night, I wish you were there with me, to feel the warmth of ur skin would be a blessing on a cold night. When I sleep, I dream of being with you again, because the loneliness can only be filled by yearning for the day we move in together. While I am alive, I want to make you as happy as you can be :) I love you more than life Genesis <3",
    image: ""
  },
  {
    date: "2026-08-25",
    mood: "",
    text: "You are the most amazing woman ever and I love spending time with you. I wish you had come to Ole Miss cuz then we could hangout everyday but I am SO SO proud of you for going to a super prestigious school like Vanderbilt, so proud of you my sweet girl :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-08-26",
    mood: "",
    text: "I hope you have an AMAZING! first day of class! I am so proud of everything you have accomplished and I hope I can join you if I can get in to Vanderbilt Law after I graduate! :) I love you so much Genesis <3",
    image: ""
  },
  {
    date: "2026-08-27",
    mood: "",
    text: "I love you so much and I am so sorry for upsetting you, I promise that I won't lie to you anymore and I will tell the whole truth from now on :) I love you so much Genesis <3",
    image: ""
  },
  {
    date: "2026-08-28",
    mood: "",
    text: "You are the most amazing girl in the world and I cannot wait to see you again! I have never missed someone as much as I am missing you right now and I hope that we will be together again soon :) I love you so much Genesis <3",
    image: ""
  },
  {
    date: "2026-08-29",
    mood: "",
    text: "I am so sorry that these notes took so long to get put up. That new feature is otw shortly, just taking longer than expected as I have some other stuff to finish up :) I love you so much Genesis <3",
    image: ""
  },
  {
    date: "2026-08-30",
    mood: "",
    text: "You are so amazing and I am so lucky to have you in my life. I have been missing you so much since we went back to college, I really hope you can come down in September :) I love you tons Genesis <3",
    image: ""
  },
  {
    date: "2026-08-31",
    mood: "",
    text: "I can't wait to see you in October, we are gonna have a night. Wish I could come in earlier but I have to get all my school work done that Friday so I can focus on you and get you properly reminded of how amazing I am :) I love you so much Genesis, Miss you tons <3",
    image: ""
  },
  {
    date: "2026-09-01",
    mood: "",
    text: "COUNTDOWN TO OUR ANNIVERSARY!! I love you so much and you are the most amazing girl in the world. The smartest. The most caring. The sexiest :) I love you so much Genesis <3",
    image: ""
  },
  {
    date: "2026-09-02",
    mood: "",
    text: "I want to give you everything that you have ever wanted in life, I have this like primal urge to buy you things, please help me lol :) I love you a lot Genesis <3",
    image: ""
  }, 
  {
    date: "2026-09-03",
    mood: "",
    text: "I love talking to you and I can't wait to see you again! I am so happy that you're coming down in September, I miss you a lot :) I love you <3",
    image: ""
  },
  {
    date: "2026-09-04",
    mood: "",
    text: "I am so excited to come up to Nashville and see you October 10th and then we can have our fun :) I love you so much <3",
    image: ""
  },
  {
    date: "2026-09-05",
    mood: "",
    text: "You are the most amazing girl in the world and I cannot wait to see you in the next couple weeks. Be prepared to get tossed love :) I love you so much <3",
    image: ""
  },
  {
    date: "2026-09-06",
    mood: "",
    text: "I can't wait to see you for Halloween. We are gonna do some things probably very drunk. You're gonna look really good, I can't wait :) I love you so much <3",
    image: ""
  },
  {
    date: "2026-09-07",
    mood: "",
    text: "You are the smartest girl in the world and I CANNOT WAIT to see you again. I have been missing you so much and I am like dying to see you :) I love you so much <3",
    image: ""
  },
  {
    date: "2026-09-08",
    mood: "",
    text: "I love how successful you are and I love how much you strive to make yourself better as a woman, partner, friend, and person :) I love you so much Genesis <3",
    image: ""
  },
  {
    date: "2026-09-09",
    mood: "",
    text: "You are so interesting to me sometimes. I don't know why you're with me, I simply cannot explain it. But I am grateful very day to have you in my life :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-09-10",
    mood: "",
    text: "I just adore you and I want to spend the rest of my life with you if you'd do me such a pleasure :) I love you so much Genesis <3",
    image: ""
  },
  {
    date: "2026-09-11",
    mood: "",
    text: "I am so excited to see you and I am grateful to have you in my life. i think abt you every day :) I love you so much Genesis <3",
    image: ""
  },
  {
    date: "2026-09-12",
    mood: "",
    text: "You are my favorite person in the world and I can't wait to spend my life with you if you'll have me :) I love you so much Genesis <3",
    image: ""
  },
  {
    date: "2026-09-13",
    mood: "",
    text: "I can't wait to see you in 2 weeks, I'm counting down the days. Also, it's our anniversary tomorrow and maybe we should  try and do something for it. Just a thought :) I love you so much Genesis <3",
    image: ""
  },
  {
    date: "2026-09-14",
    mood: "",
    text: "You will get an anniversary note tomorrow, because of this, you will not be getting a note today. My apologies, gotta save it for tomorrow :) love you tho <3",
    image: ""
  },
  {
    date: "2026-09-15",
    mood: "HAPPY ANNIVERSARY",
    text: "Today marks 365 days of us together. 365 days of love. 365 days of tears. 365 days of fights. 365 days of distance. Now, maybe it marks a year of a lot of pain, and maybe it marks a year of a lot of joy, but I hate thinking about it that way. Today, on this day, 1 year ago, you said yes to being my girlfriend. And today, 2 years from now, hopefully you'll say yes to being my wife. And today, 10 years from now, maybe we'll be introducing our baby girl into the world. And today, 60 years from now, we'll be floating on the water and enjoying the sunset as time passes by sitting next to each other. And today, on this day, I sit writing this to you as a promise to always love and care for you. To always cherish and protect you. To always listen and do for you. To always cook and clean for you. To always wake you up in the morning with a smile on my face knowing that I just woke up next to you. And today, I remember all of the good times we have had together, and pray that God protects us as we see all the good times ahead. I love you Genesis. Today. Tomorrow. Forever. <3",
    image: ""
  },
  {
    date: "2026-09-16",
    mood: "",
    text: "I love you so much and I am so proud of how hard you work and how well you compose yourself. I am so proud of you over at Vanderbilt working your ass off right now :) I love you so much and I am rooting for you <3",
    image: ""
  },
  {
    date: "2026-09-17",
    mood: "",
    text: "I can't wait to see you next week! I hope we get to spend a decent bit of time together :) I love you so much and I am rooting for you <3",
    image: ""
  },
  {
    date: "2026-09-18",
    mood: "",
    text: "You are the most beautiful girl in the world and I can't wait until I get to see you in person :) I love you so much <3",
    image: ""
  },
  {
    date: "2026-09-19",
    mood: "",
    text: "You are the most amazing person in my life and I love you more every single day :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-09-20",
    mood: "",
    text: "YAY less than a week until I get to see you! I am so excited I'm like shaking :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-09-21",
    mood: "",
    text: "Only 5 days until I get to see you. I am being really impatient about it. I can't shut up about it. I am so excited :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-09-22",
    mood: "",
    text: "4 Days left! You're going to do amazing on you're test! Don't sweat it, you're the smartest girl in the world :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-09-23",
    mood: "",
    text: "3 MORE DAYS! I only have to suffer through 3 more days without seeing you. You have no idea how excited I am right now :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-09-24",
    mood: "",
    text: "2 DAYS LEFT! I'm like tingling right now just thinking about you being here. I am so fucking excited to see you, please hurry up :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-09-25",
    mood: "",
    text: "1 DAY LEFT! I am being so impatient about this im ngl. I wish you could just teleport, that would be a lot easier :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-09-26",
    mood: "",
    text: "I have been waiting so impatiently for you to get here. Please hurry up, I'm tryna get you tossed :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-09-27",
    mood: "",
    text: "I had such a fun time this weekend, I can't wait to do it again :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-09-28",
    mood: "",
    text: "I miss you already. I was sad to see you go but I am really glad that I did get to see you. Counting down the days until I get to Nashville :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-09-29",
    mood: "",
    text: "Hey beautiful. I can't wait to see you next weekend, we're gonna have an amazing time! I miss you so much :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-09-30",
    mood: "",
    text: "I am sorry that notes have been lacking the last couple days. I got really distracted with school which is no excuse because you are insanely important to me and a serious priority in my life. I miss you everyday :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-01",
    mood: "",
    text: "I am so excited to come to Nashville and see you finally. I have missed u so much since you left and I want to see you again :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-02",
    mood: "",
    text: "I have been exhausted recently and I have no idea why. But talking to you has been keeping me going and I am so grateful to have someone like that in my life :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-03",
    mood: "",
    text: "I know last night wasn't a good argument or situation. I am gonna give you the space you want, I am so sorry that this happened. I don't want to lose you over this. I hope we can move past this Genesis :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-04",
    mood: "",
    text: "I LOVE YOU SO MUCH!!!! You are the most amazing girl in the world and I cannot WAIT to see you this weekend :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-05",
    mood: "",
    text: "I can't wait to see you this weekend and I am so excited to go to the game (if you can get me a ticket) :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-06",
    mood: "",
    text: "You are so beautiful and I love seeing you, it genuinely just fills me with serotonin :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-07",
    mood: "",
    text: "You are amazing and I just want to be with you forever, we should just do that bc i said so :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-08",
    mood: "",
    text: "I say we stay together forever, we will do that :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-09",
    mood: "",
    text: "You are amazing and I am so excited to see you tomorrow!!! :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-10",
    mood: "",
    text: "Sorry for being exhausted all day, I prolly should've just went to sleep lol :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-11",
    mood: "",
    text: "I had so much fun with you this weekend! I will DEFINITELY be back for Halloween :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-12",
    mood: "",
    text: "I miss you already, I AM SUPERMAN :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-13",
    mood: "",
    text: "I cannot WAIT to see you for Halloween! I am so excited to go back to Nashville and I just want to see you again :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-14",
    mood: "",
    text: "I am so sorry that I got back to Oxford and decided that being a dickhead was the right move. I have been so exhausted and I miss you and I've been applying to these internships and trying to keep making some money and it's just a lot. I am so sorry, you are so important to me and I hope you can forgive me :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-15",
    mood: "",
    text: "I can't wait to see you again and I am missing you like crazy. Come back to me sooner rather than later :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-16",
    mood: "",
    text: "I LOVE YOU SO MUCH!! You are the most amazing, brilliant, and beautiful woman I have ever met and I can't wait to spend the rest of my life with you :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-17",
    mood: "",
    text: "I can't wait to see you next weekend! I have missed you so much since I left Nashville :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-18",
    mood: "",
    text: "You are the most amazing and talented woman in the world and, one day, I WILL make you my wife :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-19",
    mood: "",
    text: "I was thinking the other day about saying 'my wife said this' or 'my wife said that' and so now I have started referring to you as 'the wife' which feels so good to say :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-20",
    mood: "",
    text: "I can't wait to marry you. Sorry, it's just been on the brain recently and I just want it to happen sooner rather than later :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-21",
    mood: "",
    text: "I can't wait to see you this weekend. Sorry that it was Oct. 16 for so long, I will be more on top of this from now on! :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-22",
    mood: "",
    text: "I am so excited to see you this weekend! I can't wait to see you again, Ive missed you :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-23",
    mood: "",
    text: "I had so much fun with you tonight! I can't wait to see you for Halloween! I'm still unsure if I am wearing kackis or not :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-24",
    mood: "",
    text: "I am so excited to see you for Halloween! I hope we have an amazing weekend together! :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-25",
    mood: "",
    text: "Welp, it's official, i miss you again. This sucks like actually (even tho we're only friends lol) :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-26",
    mood: "",
    text: "I miss you so much all the time and I just want to have you back around me :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-27",
    mood: "",
    text: "I wanna see you so badly all the time, it's so upsetting :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-28",
    mood: "",
    text: "I might just kms with how much I miss you, but then I'd miss you more and you'd miss me so maybe not :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-29",
    mood: "",
    text: "I miss you so much and I am so excited to come see you today! Please hangout with me, i miss you :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-30",
    mood: "",
    text: "I loved spending Halloweekend with you, I can't wait to see you again for Thanksgiving :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-10-31",
    mood: "",
    text: "I love you more than you will ever know and I will spend my life trying to make you the happiest woman in the world :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-01",
    mood: "",
    text: "Welp, I am back in Mississippi and i hate being without you. I miss you so much i might actually cry :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-02",
    mood: "",
    text: "Back to class and all I can think about is you. Thanksgiving needs to hurry up :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-03",
    mood: "",
    text: "You are the most beautiful girl in the world and it's lowkey not even close :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-04",
    mood: "",
    text: "I am so proud of you for working your ass off at Vanderbilt. Smartest girl in the world fr :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-05",
    mood: "",
    text: "I say we just skip straight to Thanksgiving. I don't make the rules but I should :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-06",
    mood: "",
    text: "Another weekend without you, which is just rude ngl. I miss you tons :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-07",
    mood: "",
    text: "Still calling you 'the wife' btw, and it still feels so good to say :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-08",
    mood: "",
    text: "Less than 3 weeks until Thanksgiving! I am already being so impatient about it :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-09",
    mood: "",
    text: "Monday again and the only thing getting me through it is talking to you. Thanksgiving can't come fast enough :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-10",
    mood: "",
    text: "You are the smartest, prettiest, most amazing girl in the world and I still have no idea how I pulled that off :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-11",
    mood: "",
    text: "Was thinking about Lake Como again today. Just so you know, that's still the plan and I'm not letting it go :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-12",
    mood: "",
    text: "I am so proud of how hard you've been grinding at Vanderbilt. Don't forget to take a break sometimes, even the smartest girl in the world needs a nap :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-13",
    mood: "",
    text: "Happy Friday the 13th! Nothing scary about today except how much I miss you fr :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-14",
    mood: "",
    text: "Another weekend without you. Still rude, still not a fan, still filing a complaint :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-15",
    mood: "",
    text: "14 months with you today. I'd do every single one of them all over again and I can't wait for all the ones still coming :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-16",
    mood: "",
    text: "10 DAYS UNTIL THANKSGIVING! The countdown is officially on and you can't stop me :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-17",
    mood: "",
    text: "9 days left! I'm being so impatient about it ngl, I just want to see you already :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-18",
    mood: "",
    text: "8 DAYS! Also sorry the notes were stuck on the 8th for a minute, I'm all caught up now and I'm not falling behind again. You deserve better than that :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-19",
    mood: "",
    text: "7 DAYS UNTIL THANKSGIVING! I think time needs to start moving a little faster bc I am getting very impatient :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-20",
    mood: "",
    text: "You are genuinely my favorite person to bother and I hope you know that this is a permanent thing :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-21",
    mood: "",
    text: "I miss you so much. I would take even like 10 minutes with you rn and be the happiest man in the world :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-22",
    mood: "",
    text: "I hope you know how incredibly proud I am of you and everything you are doing. I am always rooting for you :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-23",
    mood: "",
    text: "How is it already Monday again?? I vote we just skip the rest of the week and go to Thanksgiving :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-24",
    mood: "",
    text: "2 DAYS UNTIL THANKSGIVING!! I am so ready for a break from school and to spend more time with you :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-25",
    mood: "",
    text: "I am so excited for tomorrow! You are the thing I am most thankful for this year btw :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-26",
    mood: "",
    text: "HAPPY THANKSGIVING!! Out of everything I have to be thankful for, you are by far at the top of the list. I am so lucky to have you :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-27",
    mood: "",
    text: "Ngl one day of saying how thankful I am for you is not nearly enough so you get to hear it again today :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-28",
    mood: "",
    text: "I hope we get to spend a lot more time together over winter break. I wanna make the most of every minute I get with you :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-29",
    mood: "",
    text: "Christmas is getting closer and I am lowkey more excited to spend time with you than I am for Christmas itself :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-11-30",
    mood: "",
    text: "Last day of November already which is absolutely insane. I can't wait until we're done with finals and can finally relax for a little bit :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-01",
    mood: "",
    text: "HAPPY DECEMBER!! I hope you know getting to love you is still my favorite part of every month :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-02",
    mood: "",
    text: "I hope you know that even on the most boring days, I could do absolutely nothing with you and still have the best time :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-03",
    mood: "",
    text: "I am so ready to be done with this semester ngl. I just wanna spend time with my beautiful girlfriend and not have to think about school for a little bit :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-04",
    mood: "",
    text: "I hope you know how happy it makes me that I get to call you my girlfriend. I definitely got the better end of that deal :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-05",
    mood: "",
    text: "I really hope you know that as much as I love teasing you, I love making you smile even more :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-06",
    mood: "",
    text: "I think one of my favorite things about us is how easily you can make me laugh. I hope I get to laugh with you for a very long time :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-07",
    mood: "",
    text: "It is officially finals week and I think the only thing getting me through it is knowing I get more time with you when it's over :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-08",
    mood: "",
    text: "Ngl one of the best parts of being with you is that I can be completely myself around you. I hope you always feel the same way with me :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-09",
    mood: "",
    text: "I wanna be the person you can tell every little random thing to. I love hearing about your day, even the parts you think are boring :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-10",
    mood: "",
    text: "It's honestly still kinda crazy to me that out of everybody in the world I got lucky enough to meet you :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-11",
    mood: "",
    text: "Just so you know, I'm still gonna flirt with you like I'm trying to get you to date me :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-12",
    mood: "",
    text: "Ngl I wish there was a snooze button for saying bye to you. I'd hit it at least three times :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-13",
    mood: "",
    text: "I love when one of us says something dumb and instead of being the reasonable one, the other one makes it worse :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-14",
    mood: "",
    text: "Ngl you’d make a grocery run fun. We’d probably forget half the list but at least we’d come home with good snacks :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-15",
    mood: "",
    text: "If you ever need someone to hype you up over something tiny, I volunteer. I can make a way bigger deal out of it than necessary :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-16",
    mood: "",
    text: "Happy birthday Genesis :) I hope I made you feel even half as loved today as you make me feel all the time. I love you <3",
    image: ""
  },
  {
    date: "2026-12-17",
    mood: "",
    text: "Ngl I could be halfway through telling you a story and forget where I was going because I got distracted by how pretty you are :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-18",
    mood: "",
    text: "Ngl “Reminders of You” is a pretty accurate name for our playlist. The problem is I hear songs that remind me of you even when it’s not on :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-19",
    mood: "",
    text: "Ngl I’d give you the last bite of my dessert even if you said you didn’t want any when I ordered it :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-20",
    mood: "",
    text: "I hope I’m still making you laugh when we’re old. By then I might get a laugh just trying to get off the couch :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-21",
    mood: "",
    text: "When something good happens, my first thought is usually “I gotta tell Genesis.” Then I get excited all over again just thinking about telling you :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-22",
    mood: "",
    text: "Ngl I think we'd look pretty cute in matching Christmas pajamas. I'd even let you pick the most ridiculous pair you could find :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-23",
    mood: "",
    text: "I wanna be the couple that makes hot chocolate and puts on a Christmas movie just to spend half of it talking instead of actually watching it :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-24",
    mood: "",
    text: "MERRY CHRISTMAS EVE!! I can't wait for the Christmases when I get to wake up next to you and annoy you until you're ready to open presents :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-25",
    mood: "",
    text: "MERRY CHRISTMAS GENESIS!! You somehow make a random Tuesday feel like a holiday, so I hope today feels extra special for you :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-26",
    mood: "",
    text: "Ngl I wanna have a fridge covered in pictures of us someday, especially the ones where neither of us can keep a straight face :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-27",
    mood: "",
    text: "I love how much I get to learn just from talking to you. You're so smart and I hope you never forget how much I admire that about you :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-28",
    mood: "",
    text: "I wanna go to a bookstore with you someday and see what books we'd pick out for each other. I feel like you'd have a much better idea of what I'd like than I would :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-29",
    mood: "",
    text: "I wanna do a puzzle with you sometime. I feel like you'd actually be good at it and I'd just be hiding pieces from you to be annoying :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2026-12-30",
    mood: "",
    text: "I wanna dance with you in the kitchen someday even if there's absolutely no reason to be dancing. I can't promise I'll be any good at it though :) I love you Genesis <3",
    image: ""
  },
  {
    date: "2027-01-01",
    mood: "",
    text: "HAPPY NEW YEAR GENESIS!! I can't wait to find out which random days this year end up being some of our favorite memories :) I love you Genesis <3",
    image: ""
  }
];
