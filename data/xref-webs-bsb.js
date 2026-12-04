/* global window */
/**
 * Scripture Web: Cross-Reference Swinger — BSB Cross-Reference Webs, Decoys, Endless Generator & 9-Language i18n
 * Translation: Berean Standard Bible (BSB)
 * Release: 2026.12.05
 */
(function (global) {
  'use strict';

  var BOOKS_66 = [
    'Gen', 'Exod', 'Lev', 'Num', 'Deut', 'Josh', 'Judg', 'Ruth', '1 Sam', '2 Sam',
    '1 Kgs', '2 Kgs', '1 Chr', '2 Chr', 'Ezra', 'Neh', 'Esth', 'Job', 'Ps', 'Prov',
    'Eccl', 'Song', 'Isa', 'Jer', 'Lam', 'Ezek', 'Dan', 'Hos', 'Joel', 'Amos',
    'Obad', 'Jonah', 'Mic', 'Nah', 'Hab', 'Zeph', 'Hag', 'Zech', 'Mal',
    'Matt', 'Mark', 'Luke', 'John', 'Acts', 'Rom', '1 Cor', '2 Cor', 'Gal', 'Eph',
    'Phil', 'Col', '1 Thess', '2 Thess', '1 Tim', '2 Tim', 'Titus', 'Phlm', 'Heb',
    'Jas', '1 Pet', '2 Pet', '1 John', '2 John', '3 John', 'Jude', 'Rev'
  ];

  var CORE_CHAINS = [
    {
      id: 'christmas-incarnation',
      level: 1,
      pack: 'christmas',
      title: 'Christmas & Incarnation Web',
      themeColor: '#F59E0B',
      summary: 'From the Protoevangelium in Eden to Bethlehem and the Word made flesh—every promise converges in Christ.',
      nodes: [
        {
          ref: 'Gen 3:15',
          bookIdx: 0,
          text: 'And I will put enmity between you and the woman, and between your seed and her seed. He will crush your head, and you will strike his heel.',
          linkInsight: 'Anchor Promise (Protoevangelium): God pledges a virgin-born "seed of the woman" who will crush the serpent.'
        },
        {
          ref: 'Isa 7:14',
          bookIdx: 22,
          text: 'Therefore the Lord Himself will give you a sign: Behold, the virgin will conceive and give birth to a son, and will call Him Immanuel.',
          linkInsight: 'Gen 3:15 -> Isa 7:14: The promised "seed of the woman" is revealed as Immanuel—"God with us"—born of a virgin.'
        },
        {
          ref: 'Matt 1:23',
          bookIdx: 39,
          text: '“Behold, the virgin will be with child and will give birth to a son, and they will call Him Immanuel” (which means, “God with us”).',
          linkInsight: 'Isa 7:14 -> Matt 1:23: Matthew quotes Isaiah directly, declaring Jesus’ conception by the Holy Spirit as its fulfillment.'
        },
        {
          ref: 'Mic 5:2',
          bookIdx: 32,
          text: 'But you, Bethlehem Ephrathah, who are small among the clans of Judah, out of you will come forth for Me One to be ruler over Israel, whose origins are of old, from the days of eternity.',
          linkInsight: 'Matt 1:23 -> Mic 5:2: Immanuel’s exact birthplace is foretold—tiny Bethlehem—for an eternal Ruler.'
        },
        {
          ref: 'Luke 2:11',
          bookIdx: 41,
          text: 'Today in the city of David a Savior has been born to you. He is Christ the Lord!',
          linkInsight: 'Mic 5:2 -> Luke 2:11: Angels announce that the eternal Ruler foretold for Bethlehem has arrived as Savior and Lord.'
        },
        {
          ref: 'John 1:14',
          bookIdx: 42,
          text: 'The Word became flesh and made His dwelling among us. We have seen His glory, the glory of the one and only Son from the Father, full of grace and truth.',
          linkInsight: 'Luke 2:11 -> John 1:14: John unfolds the cosmic meaning of Bethlehem—the eternal Word tabernacling in human flesh.'
        },
        {
          ref: 'Gal 4:4',
          bookIdx: 47,
          text: 'But when the time had fully come, God sent His Son, born of a woman, born under the law,',
          linkInsight: 'John 1:14 -> Gal 4:4: Paul weaves the full circle—sent in the fullness of time, born of a woman to redeem us.'
        }
      ]
    },
    {
      id: 'suffering-servant-cross',
      level: 2,
      pack: 'redemption',
      title: 'Suffering Servant & Cross Web',
      themeColor: '#EF4444',
      summary: 'Moriah’s ram, Passover’s blood, Psalm 22, and Isaiah 53 interlock into Calvary’s atoning sacrifice.',
      nodes: [
        {
          ref: 'Gen 22:8',
          bookIdx: 0,
          text: 'Abraham answered, “God Himself will provide the lamb for the burnt offering, my son.” And the two walked on together.',
          linkInsight: 'Anchor Sacrifice: On Mount Moriah, Abraham’s faith points forward—God Himself will supply the substitute Lamb.'
        },
        {
          ref: 'Exod 12:13',
          bookIdx: 1,
          text: 'The blood on the houses where you are staying will be a sign; when I see the blood, I will pass over you. No plague of destruction will touch you when I strike the land of Egypt.',
          linkInsight: 'Gen 22:8 -> Exod 12:13: The provided lamb’s blood shields covenant households from judgment at Passover.'
        },
        {
          ref: 'Ps 22:16',
          bookIdx: 18,
          text: 'For dogs surround me; a band of evil men encircles me; they have pierced my hands and feet.',
          linkInsight: 'Exod 12:13 -> Ps 22:16: Centuries before Roman crucifixion, David sees the Sufferer’s hands and feet pierced.'
        },
        {
          ref: 'Ps 22:18',
          bookIdx: 18,
          text: 'They divide my garments among them and cast lots for my clothing.',
          linkInsight: 'Ps 22:16 -> Ps 22:18: Even the soldiers gambling over the Sufferer’s tunic is pictured inside the same psalm.'
        },
        {
          ref: 'Isa 53:5',
          bookIdx: 22,
          text: 'But He was pierced for our transgressions, He was crushed for our iniquities; the punishment that brought us peace was upon Him, and by His stripes we are healed.',
          linkInsight: 'Ps 22:18 -> Isa 53:5: Isaiah explains why the Servant is pierced—bearing our sins as the substitutionary Lamb.'
        },
        {
          ref: 'John 1:29',
          bookIdx: 42,
          text: 'The next day John saw Jesus coming toward him and said, “Look, the Lamb of God, who takes away the sin of the world!”',
          linkInsight: 'Isa 53:5 -> John 1:29: John the Baptist unites Moriah, Passover, and Isaiah 53 in one title—the Lamb of God.'
        },
        {
          ref: 'John 19:24',
          bookIdx: 42,
          text: 'So they said to one another, “Let us not tear it. Instead, let us cast lots to see who gets it.” This was to fulfill the Scripture: “They divided My garments among them, and cast lots for My clothing.” So that is what the soldiers did.',
          linkInsight: 'John 1:29 -> John 19:24: At the cross, soldiers fulfill Psalm 22:18 down to the seamless robe.'
        },
        {
          ref: '1 Pet 2:24',
          bookIdx: 59,
          text: 'He Himself bore our sins in His body on the tree, so that we might die to sin and live to righteousness. “By His stripes you are healed.”',
          linkInsight: 'John 19:24 -> 1 Pet 2:24: Peter quotes Isaiah 53 directly, sealing the cross as our healing and righteousness.'
        }
      ]
    },
    {
      id: 'creation-eternal-word',
      level: 3,
      pack: 'systematic',
      title: 'Creation & Eternal Word Web',
      themeColor: '#38BDF8',
      summary: 'Genesis 1 echoes into Psalms, Proverbs, Colossians, Hebrews, and the throne room of Revelation.',
      nodes: [
        {
          ref: 'Gen 1:1',
          bookIdx: 0,
          text: 'In the beginning God created the heavens and the earth.',
          linkInsight: 'Anchor Origin: Before time or matter existed, the eternal God spoke all creation into being.'
        },
        {
          ref: 'Ps 33:6',
          bookIdx: 18,
          text: 'By the word of the LORD the heavens were made, and all the stars by the breath of His mouth.',
          linkInsight: 'Gen 1:1 -> Ps 33:6: Creation happened specifically through the Word and Breath (Spirit) of the LORD.'
        },
        {
          ref: 'Prov 8:22',
          bookIdx: 19,
          text: '“The LORD possessed me at the beginning of His way, before His deeds of old.”',
          linkInsight: 'Ps 33:6 -> Prov 8:22: Divine Wisdom stood with the Creator before the dawn of the universe.'
        },
        {
          ref: 'John 1:1',
          bookIdx: 42,
          text: 'In the beginning was the Word, and the Word was with God, and the Word was God.',
          linkInsight: 'Prov 8:22 -> John 1:1: John echoes Gen 1:1—the eternal Word was already with God and is God.'
        },
        {
          ref: 'Col 1:16',
          bookIdx: 50,
          text: 'For in Him all things were created, things in heaven and on earth, visible and invisible, whether thrones or dominions or rulers or authorities. All things were created through Him and for Him.',
          linkInsight: 'John 1:1 -> Col 1:16: Paul affirms every visible and invisible realm was created through Christ and for Christ.'
        },
        {
          ref: 'Heb 1:2',
          bookIdx: 57,
          text: 'But in these last days He has spoken to us by His Son, whom He appointed heir of all things, and through whom He made the universe.',
          linkInsight: 'Col 1:16 -> Heb 1:2: The Son is both the Agent who framed the ages and the Heir of all creation.'
        },
        {
          ref: 'Rev 4:11',
          bookIdx: 65,
          text: '“You are worthy, our Lord and God, to receive glory and honor and power, for You created all things; by Your will they exist and came to be.”',
          linkInsight: 'Heb 1:2 -> Rev 4:11: Heaven’s final hymn crowns the Creator—every galaxy exists by His sovereign will.'
        }
      ]
    },
    {
      id: 'davidic-throne-king',
      level: 4,
      pack: 'redemption',
      title: 'Davidic Throne & King Web',
      themeColor: '#A855F7',
      summary: 'From Judah’s scepter and Balaam’s star to David’s everlasting throne and the Bright Morning Star.',
      nodes: [
        {
          ref: 'Gen 49:10',
          bookIdx: 0,
          text: 'The scepter will not depart from Judah, nor the staff from between his feet, until Shiloh comes and the allegiance of the nations is his.',
          linkInsight: 'Anchor Kingship: Jacob blesses Judah with an enduring royal scepter commanding the nations’ obedience.'
        },
        {
          ref: 'Num 24:17',
          bookIdx: 3,
          text: 'I see him, but not now; I behold him, but not near. A star will come forth from Jacob, and a scepter will rise from Israel.',
          linkInsight: 'Gen 49:10 -> Num 24:17: Even Balaam prophesies a rising Star and Scepter coming out of Jacob.'
        },
        {
          ref: '2 Sam 7:16',
          bookIdx: 9,
          text: 'Your house and kingdom will endure forever before Me, and your throne will be established forever.',
          linkInsight: 'Num 24:17 -> 2 Sam 7:16: God covenants with David that his royal throne will stand forever.'
        },
        {
          ref: 'Ps 110:1',
          bookIdx: 18,
          text: 'The LORD said to my Lord: “Sit at My right hand until I make Your enemies a footstool for Your feet.”',
          linkInsight: '2 Sam 7:16 -> Ps 110:1: David calls his coming Heir “my Lord,” enthroned at the Father’s right hand.'
        },
        {
          ref: 'Zech 9:9',
          bookIdx: 37,
          text: 'Rejoice greatly, O Daughter of Zion! Shout in triumph, O Daughter of Jerusalem! See, your King comes to you, righteous and victorious, humble and riding on a donkey, on a colt, the foal of a donkey.',
          linkInsight: 'Ps 110:1 -> Zech 9:9: Yet Israel’s triumphant King enters Jerusalem in humility on a donkey’s colt.'
        },
        {
          ref: 'Matt 21:5',
          bookIdx: 39,
          text: '“Say to the Daughter of Zion, ‘See, your King comes to you, gentle and riding on a donkey, on a colt, the foal of a donkey.’”',
          linkInsight: 'Zech 9:9 -> Matt 21:5: On Palm Sunday, Jesus rides into Jerusalem fulfilling Zechariah’s sign.'
        },
        {
          ref: 'Luke 1:32',
          bookIdx: 41,
          text: 'He will be great and will be called the Son of the Most High. The Lord God will give Him the throne of His father David,',
          linkInsight: 'Matt 21:5 -> Luke 1:32: Gabriel links the Annunciation directly to David’s everlasting throne.'
        },
        {
          ref: 'Rev 22:16',
          bookIdx: 65,
          text: '“I, Jesus, have sent My angel to give you this testimony for the churches. I am the Root and the Offspring of David, the bright Morning Star.”',
          linkInsight: 'Luke 1:32 -> Rev 22:16: Jesus unites Balaam’s Star and David’s Covenant—the Root, Offspring, and Morning Star.'
        }
      ]
    },
    {
      id: 'new-covenant-spirit',
      level: 5,
      pack: 'systematic',
      title: 'New Covenant & Spirit Web',
      themeColor: '#10B981',
      summary: 'God promises circumcised hearts, the Law written within, and the outpouring of His Spirit.',
      nodes: [
        {
          ref: 'Deut 30:6',
          bookIdx: 4,
          text: 'The LORD your God will circumcise your hearts and the hearts of your descendants, and you will love Him with all your heart and with all your soul, so that you may live.',
          linkInsight: 'Anchor Heart-Renewal: Moses foresees a day when God Himself transforms Israel’s heart from within.'
        },
        {
          ref: 'Jer 31:33',
          bookIdx: 23,
          text: '“But this is the covenant I will make with the house of Israel after those days,” declares the LORD. “I will put My law in their minds and inscribe it on their hearts. And I will be their God, and they will be My people.”',
          linkInsight: 'Deut 30:6 -> Jer 31:33: Jeremiah names this heart transformation the New Covenant written on hearts, not stone.'
        },
        {
          ref: 'Ezek 36:26',
          bookIdx: 25,
          text: 'I will give you a new heart and put a new spirit within you; I will remove your heart of stone and give you a heart of flesh.',
          linkInsight: 'Jer 31:33 -> Ezek 36:26: Ezekiel adds that God’s Spirit will replace stony hearts with living obedience.'
        },
        {
          ref: 'Joel 2:28',
          bookIdx: 28,
          text: 'And afterward, I will pour out My Spirit on all people. Your sons and daughters will prophesy, your old men will dream dreams, your young men will see visions.',
          linkInsight: 'Ezek 36:26 -> Joel 2:28: Joel widens the promise—God’s Spirit will pour out upon all flesh.'
        },
        {
          ref: 'Acts 2:17',
          bookIdx: 43,
          text: '“In the last days, God says, I will pour out My Spirit on all people. Your sons and daughters will prophesy, your young men will see visions, your old men will dream dreams.”',
          linkInsight: 'Joel 2:28 -> Acts 2:17: At Pentecost, Peter proclaims Joel’s prophecy fulfilled as the Spirit descends.'
        },
        {
          ref: '2 Cor 3:6',
          bookIdx: 46,
          text: 'And He has qualified us as ministers of a new covenant, not of the letter but of the Spirit; for the letter kills, but the Spirit gives life.',
          linkInsight: 'Acts 2:17 -> 2 Cor 3:6: Paul contrasts tablets of stone with the life-giving New Covenant of the Spirit.'
        },
        {
          ref: 'Heb 8:10',
          bookIdx: 57,
          text: '“For this is the covenant I will make with the house of Israel after those days, declares the Lord. I will put My laws in their minds and inscribe them on their hearts. And I will be their God, and they will be My people.”',
          linkInsight: '2 Cor 3:6 -> Heb 8:10: Hebrews quotes Jeremiah 31 in full—sealed forever by Christ our High Priest.'
        }
      ]
    },
    {
      id: 'resurrection-victory',
      level: 6,
      pack: 'redemption',
      title: 'Resurrection & Eternal Victory Web',
      themeColor: '#F97316',
      summary: 'Job’s Redeemer, David’s incorruptible Holy One, and Hosea’s defeated grave triumph in the empty tomb.',
      nodes: [
        {
          ref: 'Job 19:25',
          bookIdx: 17,
          text: 'But I know that my Redeemer lives, and in the end He will stand upon the earth.',
          linkInsight: 'Anchor Hope: Out of deepest affliction, Job confesses a living Redeemer who will stand upon the earth.'
        },
        {
          ref: 'Ps 16:10',
          bookIdx: 18,
          text: 'For You will not abandon my soul to Sheol, nor will You let Your Holy One see decay.',
          linkInsight: 'Job 19:25 -> Ps 16:10: David prophesies that God’s Holy One will not remain in the grave or decay.'
        },
        {
          ref: 'Hos 13:14',
          bookIdx: 27,
          text: 'I will ransom them from the power of Sheol; I will redeem them from death. Where, O Death, are your plagues? Where, O Sheol, is your sting?',
          linkInsight: 'Ps 16:10 -> Hos 13:14: Hosea taunts death and the grave because the Redeemer will ransom His people.'
        },
        {
          ref: 'Matt 28:6',
          bookIdx: 39,
          text: 'He is not here; He has risen, just as He said! Come, see the place where He lay.',
          linkInsight: 'Hos 13:14 -> Matt 28:6: On Easter morning, the empty tomb proves death’s power is broken forever.'
        },
        {
          ref: 'Acts 2:27',
          bookIdx: 43,
          text: '“because You will not abandon my soul to Hades, nor will You let Your Holy One see decay.”',
          linkInsight: 'Matt 28:6 -> Acts 2:27: Peter proves from Psalm 16 that David spoke of Jesus’ bodily resurrection.'
        },
        {
          ref: '1 Cor 15:55',
          bookIdx: 45,
          text: '“Where, O Death, is your victory? Where, O Death, is your sting?”',
          linkInsight: 'Acts 2:27 -> 1 Cor 15:55: Paul echoes Hosea 13:14 in triumph—in the risen Christ, death is swallowed up.'
        },
        {
          ref: 'Rev 1:18',
          bookIdx: 65,
          text: '“I am the Living One; I was dead, and behold, now I am alive forever and ever! And I hold the keys of Death and of Hades.”',
          linkInsight: '1 Cor 15:55 -> Rev 1:18: The risen Lord holds the keys of Death and Hades—our eternal guarantee.'
        }
      ]
    },
    {
      id: 'faith-justification',
      level: 7,
      pack: 'systematic',
      title: 'Faith & Justification Web',
      themeColor: '#EAB308',
      summary: 'Abraham believed God, Habakkuk lived by faith, and Paul & Hebrews anchor justification by grace.',
      nodes: [
        {
          ref: 'Gen 15:6',
          bookIdx: 0,
          text: 'Abram believed the LORD, and it was credited to him as righteousness.',
          linkInsight: 'Anchor Faith: Before the Mosaic law existed, Abram was counted righteous simply by trusting God’s promise.'
        },
        {
          ref: 'Hab 2:4',
          bookIdx: 34,
          text: 'Look at the proud one; his soul is not upright—but the righteous will live by faith.',
          linkInsight: 'Gen 15:6 -> Hab 2:4: Habakkuk crystallizes covenant survival into one golden banner—the righteous live by faith.'
        },
        {
          ref: 'Ps 32:1',
          bookIdx: 18,
          text: 'Blessed is he whose transgressions are forgiven, whose sins are covered.',
          linkInsight: 'Hab 2:4 -> Ps 32:1: David rejoices that God freely forgives and does not count sin against the believer.'
        },
        {
          ref: 'Rom 1:17',
          bookIdx: 44,
          text: 'For the gospel reveals the righteousness of God that comes by faith from start to finish, just as it is written: “The righteous will live by faith.”',
          linkInsight: 'Ps 32:1 -> Rom 1:17: Paul launches Romans by quoting Habakkuk 2:4—righteousness is by faith from first to last.'
        },
        {
          ref: 'Rom 4:3',
          bookIdx: 44,
          text: 'For what does the Scripture say? “Abraham believed God, and it was credited to him as righteousness.”',
          linkInsight: 'Rom 1:17 -> Rom 4:3: Paul links Genesis 15:6 and Psalm 32:1 together as the twin pillars of justification.'
        },
        {
          ref: 'Gal 3:11',
          bookIdx: 47,
          text: 'Now it is clear that no one is justified before God by the law, because, “The righteous will live by faith.”',
          linkInsight: 'Rom 4:3 -> Gal 3:11: To the Galatians, Paul again cites Habakkuk—the law cannot justify, only faith in Christ.'
        },
        {
          ref: 'Heb 10:38',
          bookIdx: 57,
          text: '“But My righteous one will live by faith; and if he shrinks back, I will take no pleasure in him.”',
          linkInsight: 'Gal 3:11 -> Heb 10:38: Hebrews rallies enduring believers with the same Habakkuk promise all the way home.'
        }
      ]
    },
    {
      id: 'good-shepherd-refuge',
      level: 8,
      pack: 'christmas',
      title: 'Good Shepherd & Refuge Web',
      themeColor: '#14B8A6',
      summary: 'From Psalm 23 and Ezekiel’s promised Shepherd to Jesus laying down His life and shepherding eternity.',
      nodes: [
        {
          ref: 'Ps 23:1',
          bookIdx: 18,
          text: 'The LORD is my shepherd; I shall not want.',
          linkInsight: 'Anchor Shepherd: David testifies that Yahweh Himself leads, feeds, and guards His flock.'
        },
        {
          ref: 'Isa 40:11',
          bookIdx: 22,
          text: 'He tends His flock like a shepherd; He gathers the lambs in His arms and carries them close to His heart. He gently leads the nursing ewes.',
          linkInsight: 'Ps 23:1 -> Isa 40:11: Isaiah pictures the coming Lord tenderly carrying the lambs close to His heart.'
        },
        {
          ref: 'Ezek 34:11',
          bookIdx: 25,
          text: 'For this is what the Lord GOD says: “Behold, I Myself will search for My flock and seek them out.”',
          linkInsight: 'Isa 40:11 -> Ezek 34:11: When earthly shepherds fail, God pledges to come personally to rescue His sheep.'
        },
        {
          ref: 'John 10:11',
          bookIdx: 42,
          text: 'I am the good shepherd. The good shepherd lays down His life for the sheep.',
          linkInsight: 'Ezek 34:11 -> John 10:11: Jesus steps forward as Yahweh’s promised Shepherd—and lays down His life for the flock.'
        },
        {
          ref: 'Heb 13:20',
          bookIdx: 57,
          text: 'Now may the God of peace, who through the blood of the eternal covenant brought back from the dead our Lord Jesus, that great Shepherd of the sheep,',
          linkInsight: 'John 10:11 -> Heb 13:20: Raised from the dead by the blood of the eternal covenant, Jesus is the Great Shepherd.'
        },
        {
          ref: '1 Pet 5:4',
          bookIdx: 59,
          text: 'And when the Chief Shepherd appears, you will receive the crown of glory that will never fade away.',
          linkInsight: 'Heb 13:20 -> 1 Pet 5:4: Peter reminds under-shepherds that the Chief Shepherd is returning with an unfading crown.'
        },
        {
          ref: 'Rev 7:17',
          bookIdx: 65,
          text: 'For the Lamb in the center of the throne will be their shepherd. He will lead them to springs of living water, and God will wipe away every tear from their eyes.',
          linkInsight: '1 Pet 5:4 -> Rev 7:17: In glory, the slain Lamb is forever our Shepherd beside springs of living water.'
        }
      ]
    }
  ];

  var DECOY_POOL = [
    {
      ref: 'Josh 1:9',
      bookIdx: 5,
      text: 'Have I not commanded you to be strong and courageous? Do not be afraid; do not be discouraged, for the LORD your God is with you wherever you go.',
      decoyHint: 'Josh 1:9 promises God’s courage for Joshua entering Canaan—check the specific thread clue for this web!'
    },
    {
      ref: 'Prov 3:5',
      bookIdx: 19,
      text: 'Trust in the LORD with all your heart, and lean not on your own understanding;',
      decoyHint: 'Prov 3:5 is timeless wisdom on trusting God, though it isn’t the next cross-reference link in this chain.'
    },
    {
      ref: 'Eccl 3:1',
      bookIdx: 20,
      text: 'To everything there is a season, and a time for every purpose under heaven:',
      decoyHint: 'Eccl 3:1 speaks about God’s appointed seasons—follow the glowing thread toward this chain’s next link!'
    },
    {
      ref: 'Ps 119:105',
      bookIdx: 18,
      text: 'Your word is a lamp to my feet and a light to my path.',
      decoyHint: 'Ps 119:105 celebrates Scripture’s guidance, but belongs to the Word-as-Light thread rather than this exact chord.'
    },
    {
      ref: 'Matt 28:19',
      bookIdx: 39,
      text: 'Therefore go and make disciples of all nations, baptizing them in the name of the Father, and of the Son, and of the Holy Spirit,',
      decoyHint: 'Matt 28:19 is the Great Commission—powerful truth, yet a different branch from the current link!'
    },
    {
      ref: 'Rom 8:28',
      bookIdx: 44,
      text: 'And we know that God works all things together for the good of those who love Him, who are called according to His purpose.',
      decoyHint: 'Rom 8:28 teaches God’s providence—awesome anchor, but look closely at the cross-reference clue!'
    },
    {
      ref: 'Phil 4:13',
      bookIdx: 49,
      text: 'I can do all things through Christ who gives me strength.',
      decoyHint: 'Phil 4:13 is Paul’s secret of contentment in Christ—try tapping Sense if you need the true cross-reference.'
    },
    {
      ref: 'Eph 2:8',
      bookIdx: 48,
      text: 'For it is by grace you have been saved through faith, and this not from yourselves; it is the gift of God,',
      decoyHint: 'Eph 2:8 teaches salvation by grace—close thematically, yet check the exact citation order for this chain!'
    },
    {
      ref: 'Isa 40:31',
      bookIdx: 22,
      text: 'But those who wait upon the LORD will renew their strength; they will mount up with wings like eagles; they will run and not grow weary; they will walk and not faint.',
      decoyHint: 'Isa 40:31 promises renewed strength for the weary—different chapter thread from this target.'
    },
    {
      ref: 'Jer 29:11',
      bookIdx: 23,
      text: '“For I know the plans I have for you,” declares the LORD, “plans to prosper you and not to harm you, to give you a future and a hope.”',
      decoyHint: 'Jer 29:11 speaks to the exiles in Babylon—look for the verse directly echoing your current anchor.'
    },
    {
      ref: '1 Cor 13:4',
      bookIdx: 45,
      text: 'Love is patient, love is kind. It does not envy, it does not boast, it is not proud.',
      decoyHint: '1 Cor 13:4 defines Christian agape love—separate thread from this current web chord.'
    },
    {
      ref: 'Jas 1:5',
      bookIdx: 58,
      text: 'Now if any of you lacks wisdom, he should ask God, who gives generously to all without finding fault, and it will be given to him.',
      decoyHint: 'Jas 1:5 invites prayer for wisdom—great verse, but not the next chord in this chain.'
    },
    {
      ref: 'Dan 7:13',
      bookIdx: 26,
      text: 'In my vision in the night I continued to watch, and I saw One like the Son of Man coming with the clouds of heaven.',
      decoyHint: 'Dan 7:13 reveals the heavenly Son of Man—great messianic truth, though outside this specific level’s chain.'
    },
    {
      ref: 'Neh 8:10',
      bookIdx: 15,
      text: 'Do not grieve, for the joy of the LORD is your strength.',
      decoyHint: 'Neh 8:10 celebrates covenant joy—check the Insight Pill for the exact next scripture link.'
    },
    {
      ref: 'Col 3:23',
      bookIdx: 50,
      text: 'Whatever you do, work at it with your whole being, for the Lord and not for men,',
      decoyHint: 'Col 3:23 encourages wholehearted service—watch out for decoy towers between true cross-references!'
    },
    {
      ref: '1 John 4:8',
      bookIdx: 61,
      text: 'Whoever does not love does not know God, because God is love.',
      decoyHint: '1 John 4:8 declares God’s loving nature—distinct from this web’s targeted citation.'
    }
  ];

  // Additional verified thematic pairs for procedural Endless Levels 9..300+
  var ENDLESS_CLUSTERS = [
    {
      title: 'Eternal Word & Scripture Light',
      themeColor: '#F59E0B',
      nodes: [
        { ref: 'Ps 19:7', bookIdx: 18, text: 'The law of the LORD is perfect, reviving the soul; the testimony of the LORD is trustworthy, making wise the simple.', linkInsight: 'Anchor Revelation: God’s written word revives the soul and gives wisdom.' },
        { ref: 'Ps 119:105', bookIdx: 18, text: 'Your word is a lamp to my feet and a light to my path.', linkInsight: 'Ps 19:7 -> Ps 119:105: God’s trustworthy testimony illuminates every step.' },
        { ref: 'Isa 40:8', bookIdx: 22, text: 'The grass withers and the flowers fall, but the word of our God stands forever.', linkInsight: 'Ps 119:105 -> Isa 40:8: That lamp never fades—God’s word outlasts all flesh.' },
        { ref: 'Matt 24:35', bookIdx: 39, text: 'Heaven and earth will pass away, but My words will never pass away.', linkInsight: 'Isa 40:8 -> Matt 24:35: Jesus claims the same eternal permanence for His own words.' },
        { ref: '2 Tim 3:16', bookIdx: 54, text: 'All Scripture is God-breathed and is useful for instruction, for conviction, for correction, and for training in righteousness,', linkInsight: 'Matt 24:35 -> 2 Tim 3:16: Because Scripture is God-breathed, it equips every believer.' },
        { ref: '1 Pet 1:25', bookIdx: 59, text: '“but the word of the Lord stands forever.” And this is the word that was proclaimed to you.', linkInsight: '2 Tim 3:16 -> 1 Pet 1:25: Peter quotes Isaiah 40:8 directly—the living gospel preached to us.' }
      ]
    },
    {
      title: 'Kingdom & Son of Man Web',
      themeColor: '#8B5CF6',
      nodes: [
        { ref: 'Dan 7:13', bookIdx: 26, text: 'In my vision in the night I continued to watch, and I saw One like the Son of Man coming with the clouds of heaven.', linkInsight: 'Anchor Vision: Daniel beholds the divine Son of Man approaching the Ancient of Days.' },
        { ref: 'Dan 7:14', bookIdx: 26, text: 'And He was given dominion, glory, and kingship, that the people of every nation and language should serve Him.', linkInsight: 'Dan 7:13 -> Dan 7:14: Every nation and tongue is placed under His everlasting kingdom.' },
        { ref: 'Mark 14:62', bookIdx: 40, text: '“I am,” said Jesus, “and you will see the Son of Man sitting at the right hand of Power and coming with the clouds of heaven.”', linkInsight: 'Dan 7:14 -> Mark 14:62: Before the Sanhedrin, Jesus identifies Himself as Daniel’s Son of Man.' },
        { ref: 'Matt 28:18', bookIdx: 39, text: 'Then Jesus came to them and said, “All authority in heaven and on earth has been given to Me.”', linkInsight: 'Mark 14:62 -> Matt 28:18: Risen from the dead, the Son of Man receives cosmic authority.' },
        { ref: 'Rev 1:7', bookIdx: 65, text: 'Behold, He is coming with the clouds, and every eye will see Him—even those who pierced Him.', linkInsight: 'Matt 28:18 -> Rev 1:7: John merges Daniel 7:13 and Zechariah 12:10 for His return.' },
        { ref: 'Rev 11:15', bookIdx: 65, text: '“The kingdom of the world has become the kingdom of our Lord and of His Christ, and He will reign forever and ever.”', linkInsight: 'Rev 1:7 -> Rev 11:15: The seventh trumpet seals Daniel’s eternal reign.' }
      ]
    },
    {
      title: 'Living Water & Rock of Salvation',
      themeColor: '#06B6D4',
      nodes: [
        { ref: 'Exod 17:6', bookIdx: 1, text: 'Behold, I will stand there before you by the rock at Horeb. And when you strike the rock, water will come out of it for the people to drink.', linkInsight: 'Anchor Rock: Struck in the wilderness, the rock pours out life-saving water.' },
        { ref: 'Isa 12:3', bookIdx: 22, text: 'With joy you will draw water from the springs of salvation.', linkInsight: 'Exod 17:6 -> Isa 12:3: Isaiah turns wilderness water into an emblem of coming salvation.' },
        { ref: 'John 4:14', bookIdx: 42, text: 'But whoever drinks the water I give him will never thirst. Indeed, the water I give him will become in him a fount of water springing up to eternal life.', linkInsight: 'Isa 12:3 -> John 4:14: Jesus offers living water that quenches spiritual thirst forever.' },
        { ref: 'John 7:37', bookIdx: 42, text: 'On the last and greatest day of the feast, Jesus stood up and called out in a loud voice, “If anyone is thirsty, let him come to Me and drink.”', linkInsight: 'John 4:14 -> John 7:37: At Tabernacles, Jesus points the water-drawing ceremony to Himself.' },
        { ref: '1 Cor 10:4', bookIdx: 45, text: 'and drank the same spiritual drink; for they drank from the spiritual rock that accompanied them, and that rock was Christ.', linkInsight: 'John 7:37 -> 1 Cor 10:4: Paul explicitly reveals that the wilderness Rock was Christ!' },
        { ref: 'Rev 22:17', bookIdx: 65, text: 'The Spirit and the bride say, “Come!” Let the one who hears say, “Come!” And let the one who is thirsty come, and the one who desires the water of life drink freely.', linkInsight: '1 Cor 10:4 -> Rev 22:17: Scripture closes with the free invitation to drink the water of life.' }
      ]
    },
    {
      title: 'Grace, Mercy & Unshakeable Love',
      themeColor: '#EC4899',
      nodes: [
        { ref: 'Exod 34:6', bookIdx: 1, text: 'And the LORD passed in front of Moses, calling out: “The LORD, the LORD God, compassionate and gracious, slow to anger, abounding in loving devotion and faithfulness,”', linkInsight: 'Anchor Name: God reveals His own character at Sinai—compassionate, gracious, steadfast in love.' },
        { ref: 'Ps 103:8', bookIdx: 18, text: 'The LORD is compassionate and gracious, slow to anger, abounding in loving devotion.', linkInsight: 'Exod 34:6 -> Ps 103:8: David echoes Sinai’s creed word-for-word in worship.' },
        { ref: 'Lam 3:22', bookIdx: 24, text: 'Because of the loving devotion of the LORD we are not consumed, for His mercies never fail.', linkInsight: 'Ps 103:8 -> Lam 3:22: Even amid Jerusalem’s ruins, God’s mercies are new every morning.' },
        { ref: 'Rom 5:8', bookIdx: 44, text: 'But God proves His love for us in this: While we were still sinners, Christ died for us.', linkInsight: 'Lam 3:22 -> Rom 5:8: The cross is the ultimate proof of God’s steadfast covenant love.' },
        { ref: 'Eph 2:4', bookIdx: 48, text: 'But because of His great love for us, God, who is rich in mercy,', linkInsight: 'Rom 5:8 -> Eph 2:4: Rich in mercy, God makes us alive together with Christ.' },
        { ref: 'Rom 8:38', bookIdx: 44, text: 'For I am convinced that neither death nor life, neither angels nor principalities, neither the present nor the future, nor any powers,', linkInsight: 'Eph 2:4 -> Rom 8:38: Nothing in all creation can sever us from God’s love in Christ!' }
      ]
    }
  ];

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function buildEndlessChain(levelNum) {
    var lvl = Math.max(9, Math.floor(Number(levelNum) || 9));
    var rng = mulberry32(lvl * 2654435761);
    var combined = CORE_CHAINS.concat(ENDLESS_CLUSTERS);
    var baseIdx = (lvl - 9) % combined.length;
    var base = combined[baseIdx];
    var cycle = Math.floor((lvl - 9) / combined.length) + 1;

    // Pick 6 to 8 connected nodes preserving canonical progression order
    var sourceNodes = base.nodes.slice();
    if (lvl % 3 === 0 && sourceNodes.length > 6) {
      // Subtle variation: skip an interior node and tighten insight or add an extra end link
      var dropIdx = 1 + Math.floor(rng() * (sourceNodes.length - 2));
      sourceNodes.splice(dropIdx, 1);
    }

    return {
      id: 'endless-' + lvl + '-' + (base.id || 'cluster'),
      level: lvl,
      pack: base.pack || 'endless',
      title: base.title + ' (Tier ' + (cycle + 1) + ')',
      themeColor: base.themeColor,
      summary: base.summary || 'Endless Cross-Reference Mastery Web — higher altitude, faster Distortion Bombs, sharper decoy towers!',
      nodes: sourceNodes
    };
  }

  function getChainForLevel(levelNum) {
    var lvl = Math.max(1, Math.floor(Number(levelNum) || 1));
    if (lvl <= CORE_CHAINS.length) {
      return CORE_CHAINS[lvl - 1];
    }
    return buildEndlessChain(lvl);
  }

  var I18N = {
    en: {
      appTitle: 'Scripture Web: Cross-Reference Swinger',
      levelPrefix: 'Level',
      skipIntro: 'Skip',
      replayIntro: 'Replay Intro',
      pauseTitle: 'Pause & Study',
      resume: 'Resume Swing',
      senseBtn: 'Sense',
      zipBtn: 'Zip',
      webBtn: 'Web',
      sourcesBtn: 'Sources',
      insightDefault: 'Swing toward the next glowing Cross-Reference Shard!',
      decoyBounce: 'Decoy Shard! Check the clue:',
      rescueMsg: 'Silk-Parachute Rescue! Returned to last safe shard.',
      bombDefused: 'Distortion Bomb wrapped & defused! +75',
      bombHit: 'Distortion Bomb rattled your thread! Keep swinging!',
      chordPatched: 'Chord Patched!',
      chainCompleteTitle: 'Cross-Reference Circle Restored!',
      chainCompleteDesc: 'You wove every scripture link back into an unbreakable circle of truth.',
      nextLevel: 'Next Level',
      replayChain: 'Replay Chain',
      webMapTitle: 'Circular Cross-Reference Web Map',
      webMapSub: '66 Books (Gen → Rev) — Tap any patched link to read its BSB verse & insight.',
      packLabel: 'Web Pack',
      packCore: '8 Core Webs',
      packChristmas: 'Christmas & Shepherd',
      packEndless: 'Endless (Lv 9–300+)',
      seasonLabel: 'Liturgical Season',
      langLabel: 'Language',
      themeLabel: 'Theme',
      soundLabel: 'SFX',
      logLabel: 'Patched Cross-References',
      close: 'Close',
      intro1: '63,779 Cross-References — One Unified Story',
      intro2: 'Woven Into an Unbreakable Circle of Truth...',
      intro3: 'Shattered by Attack — Swing In & Patch the Web!',
      intro4: 'Berean Web-Weaver Ready! Aim & Swing!',
      controlsHint: 'Drag left cyan ring (or WASD/Arrows) to aim • Hold right web ring (or Space) to swing & release to launch!',
      chordsLbl: 'Chords',
      bombsLbl: 'Defused',
      scrollsLbl: 'Scrolls',
      noSenseLeft: 'No Sense charges left—defuse a bomb or complete a chord!',
      noZipLeft: 'Zip recharging—swing normally for a moment!'
    },
    es: {
      appTitle: 'Red Bíblica: Balanceo de Referencias Cruzadas',
      levelPrefix: 'Nivel',
      skipIntro: 'Saltar',
      replayIntro: 'Repetir Intro',
      pauseTitle: 'Pausa y Estudio',
      resume: 'Seguir Jugando',
      senseBtn: 'Sentido',
      zipBtn: 'Impulso',
      webBtn: 'Red',
      sourcesBtn: 'Fuentes',
      insightDefault: '¡Balancéate hacia el siguiente Fragmento de Referencia Cruzada!',
      decoyBounce: '¡Fragmento señuelo! Mira la pista:',
      rescueMsg: '¡Rescate con paracaídas de seda! De vuelta al último fragmento seguro.',
      bombDefused: '¡Bomba de Distorsión envuelta y desactivada! +75',
      bombHit: '¡Una bomba sacudió tu hilo! ¡Sigue balanceándote!',
      chordPatched: '¡Arco Conectado!',
      chainCompleteTitle: '¡Círculo de Referencias Restaurado!',
      chainCompleteDesc: 'Tejiste cada pasaje bíblico en un círculo inquebrantable de verdad.',
      nextLevel: 'Siguiente Nivel',
      replayChain: 'Repetir Cadena',
      webMapTitle: 'Mapa Circular de Referencias Cruzadas',
      webMapSub: '66 Libros (Gén → Apoc) — Toca cualquier enlace conectado para leer el verso BSB.',
      packLabel: 'Paquete Web',
      packCore: '8 Redes Centrales',
      packChristmas: 'Navidad y Buen Pastor',
      packEndless: 'Infinito (Nv 9–300+)',
      seasonLabel: 'Temporada Litúrgica',
      langLabel: 'Idioma',
      themeLabel: 'Tema',
      soundLabel: 'Audio',
      logLabel: 'Referencias Conectadas',
      close: 'Cerrar',
      intro1: '63,779 Referencias Cruzadas — Una Sola Historia',
      intro2: 'Tejidas en un Círculo Inquebrantable de Verdad...',
      intro3: '¡Fracturado por el Ataque — Balancéate y Repara la Red!',
      intro4: '¡Tejedor Bereano Listo! ¡Apunta y Balancéate!',
      controlsHint: 'Arrastra el anillo izquierdo (o WASD) para apuntar • Mantén el anillo derecho (o Espacio) para balancearte.',
      chordsLbl: 'Arcos',
      bombsLbl: 'Desactivadas',
      scrollsLbl: 'Pergaminos',
      noSenseLeft: 'Sin cargas de Sentido — ¡desactiva una bomba!',
      noZipLeft: '¡Impulso recargando — balancéate un momento!'
    },
    pt: {
      appTitle: 'Teia Bíblica: Balanço de Referências Cruzadas',
      levelPrefix: 'Nível',
      skipIntro: 'Pular',
      replayIntro: 'Rever Intro',
      pauseTitle: 'Pausa e Estudo',
      resume: 'Continuar',
      senseBtn: 'Sentido',
      zipBtn: 'Disparo',
      webBtn: 'Teia',
      sourcesBtn: 'Fontes',
      insightDefault: 'Balance-se até o próximo Fragmento de Referência Cruzada!',
      decoyBounce: 'Fragmento chamariz! Veja a dica:',
      rescueMsg: 'Resgate de paraquedas de seda! De volta ao último fragmento seguro.',
      bombDefused: 'Bomba de Distorção envolvida e desarmada! +75',
      bombHit: 'Uma bomba sacudiu sua teia! Continue!',
      chordPatched: 'Arco Conectado!',
      chainCompleteTitle: 'Círculo de Referências Restaurado!',
      chainCompleteDesc: 'Você teceu cada passagem bíblica de volta em um círculo de verdade.',
      nextLevel: 'Próximo Nível',
      replayChain: 'Repetir Cadeia',
      webMapTitle: 'Mapa Circular de Referências Cruzadas',
      webMapSub: '66 Livros (Gn → Ap) — Toque em qualquer elo restaurado para ler o texto.',
      packLabel: 'Pacote',
      packCore: '8 Teias Principais',
      packChristmas: 'Natal e Bom Pastor',
      packEndless: 'Infinito (Nv 9–300+)',
      seasonLabel: 'Estação Litúrgica',
      langLabel: 'Idioma',
      themeLabel: 'Tema',
      soundLabel: 'Som',
      logLabel: 'Referências Restauradas',
      close: 'Fechar',
      intro1: '63.779 Referências Cruzadas — Uma Só História',
      intro2: 'Tecidas em um Círculo Inquebrável de Verdade...',
      intro3: 'Estilhaçado pelo Ataque — Balance e Restaure a Teia!',
      intro4: 'Tecelão Bereano Pronto! Mire e Balance!',
      controlsHint: 'Arraste o anel esquerdo (ou WASD) para mirar • Segure o anel direito (ou Espaço) para balançar.',
      chordsLbl: 'Arcos',
      bombsLbl: 'Desarmadas',
      scrollsLbl: 'Pergaminhos',
      noSenseLeft: 'Sem cargas de Sentido — desarme uma bomba!',
      noZipLeft: 'Disparo recarregando — balance normalmente!'
    },
    fr: {
      appTitle: 'Toile Biblique : Balancier des Références Croisées',
      levelPrefix: 'Niveau',
      skipIntro: 'Passer',
      replayIntro: 'Revoir l’Intro',
      pauseTitle: 'Pause & Étude',
      resume: 'Reprendre',
      senseBtn: 'Sens',
      zipBtn: 'Élan',
      webBtn: 'Toile',
      sourcesBtn: 'Sources',
      insightDefault: 'Balancez-vous vers le prochain Éclat de Référence Croisée !',
      decoyBounce: 'Éclat leurre ! Lisez l’indice :',
      rescueMsg: 'Sauvetage en parachute de soie ! Retour au dernier éclat sûr.',
      bombDefused: 'Bombe de Distorsion enveloppée et désamorcée ! +75',
      bombHit: 'Une bombe a secoué votre fil ! Continuez !',
      chordPatched: 'Arc Relié !',
      chainCompleteTitle: 'Cercle des Références Restauré !',
      chainCompleteDesc: 'Vous avez tissé chaque passage dans un cercle de vérité incassable.',
      nextLevel: 'Niveau Suivant',
      replayChain: 'Rejouer la Chaîne',
      webMapTitle: 'Carte Circulaire des Références Croisées',
      webMapSub: '66 Livres (Gen → Apoc) — Touchez un lien réparé pour lire le verset.',
      packLabel: 'Pack',
      packCore: '8 Toiles Principales',
      packChristmas: 'Noël & Bon Berger',
      packEndless: 'Infini (Niv 9–300+)',
      seasonLabel: 'Saison Liturgique',
      langLabel: 'Langue',
      themeLabel: 'Thème',
      soundLabel: 'Son',
      logLabel: 'Références Réparées',
      close: 'Fermer',
      intro1: '63 779 Références Croisées — Une Seule Histoire',
      intro2: 'Tissées en un Cercle de Vérité Incassable...',
      intro3: 'Brisé par l’Attaque — Balancez-vous et Réparez la Toile !',
      intro4: 'Tisserand Béréen Prêt ! Visez et Balancez !',
      controlsHint: 'Glissez l’anneau gauche (ou ZQSD/Flèches) pour viser • Maintenez l’anneau droit (ou Espace).',
      chordsLbl: 'Arcs',
      bombsLbl: 'Désamorcées',
      scrollsLbl: 'Rouleaux',
      noSenseLeft: 'Plus de charges Sens — désamorcez une bombe !',
      noZipLeft: 'Élan en recharge — balancez-vous !'
    },
    id: {
      appTitle: 'Jaring Alkitab: Ayunan Referensi Silang',
      levelPrefix: 'Level',
      skipIntro: 'Lewati',
      replayIntro: 'Putar Ulang Intro',
      pauseTitle: 'Jeda & Belajar',
      resume: 'Lanjutkan',
      senseBtn: 'Indra',
      zipBtn: 'Luncur',
      webBtn: 'Jaring',
      sourcesBtn: 'Sumber',
      insightDefault: 'Berayunlah menuju Pecahan Referensi Silang berikutnya!',
      decoyBounce: 'Pecahan umpan! Cek petunjuknya:',
      rescueMsg: 'Penyelamatan Parasut Sutra! Kembali ke pecahan aman terakhir.',
      bombDefused: 'Bom Distorsi dibungkus & dijinakkan! +75',
      bombHit: 'Bom Distorsi mengguncang benangmu! Terus berayun!',
      chordPatched: 'Tali Tersambung!',
      chainCompleteTitle: 'Lingkaran Referensi Pulih!',
      chainCompleteDesc: 'Anda menenun kembali setiap ayat menjadi lingkaran kebenaran yang utuh.',
      nextLevel: 'Level Berikutnya',
      replayChain: 'Ulangi Rantai',
      webMapTitle: 'Peta Melingkar Referensi Silang',
      webMapSub: '66 Kitab (Kej → Why) — Ketuk tautan yang pulih untuk membaca ayat.',
      packLabel: 'Paket Jaring',
      packCore: '8 Jaring Inti',
      packChristmas: 'Natal & Gembala Baik',
      packEndless: 'Tanpa Batas (Lv 9–300+)',
      seasonLabel: 'Musim Liturgi',
      langLabel: 'Bahasa',
      themeLabel: 'Tema',
      soundLabel: 'Suara',
      logLabel: 'Referensi Tersambung',
      close: 'Tutup',
      intro1: '63.779 Referensi Silang — Satu Kisah Utuh',
      intro2: 'Ditenun Menjadi Lingkaran Kebenaran yang Kokoh...',
      intro3: 'Hancur Diserang — Berayunlah & Tambal Jaringnya!',
      intro4: 'Penenun Berea Siap! Bidik & Berayun!',
      controlsHint: 'Seret cincin kiri (atau WASD) untuk membidik • Tahan cincin kanan (atau Spasi) untuk berayun.',
      chordsLbl: 'Tali',
      bombsLbl: 'Dijinakkan',
      scrollsLbl: 'Gulungan',
      noSenseLeft: 'Muatan Indra habis — jinakkan bom!',
      noZipLeft: 'Luncur sedang mengisi ulang!'
    },
    tl: {
      appTitle: 'Web ng Kasulatan: Tagahabi ng Cross-Reference',
      levelPrefix: 'Antas',
      skipIntro: 'Laktawan',
      replayIntro: 'Ulitin ang Intro',
      pauseTitle: 'Pahinga at Aral',
      resume: 'Magpatuloy',
      senseBtn: 'Damdam',
      zipBtn: 'Lipad',
      webBtn: 'Web',
      sourcesBtn: 'Sanggunian',
      insightDefault: 'Mag-swing patungo sa susunod na Cross-Reference Shard!',
      decoyBounce: 'Decoy Shard! Tingnan ang pahiwatig:',
      rescueMsg: 'Silk-Parachute Rescue! Ibinalik sa huling ligtas na shard.',
      bombDefused: 'Nabalot at na-defuse ang Distortion Bomb! +75',
      bombHit: 'Niyanig ng bomba ang hibla mo! Tuloy ang swing!',
      chordPatched: 'Naikabit ang Sinulid!',
      chainCompleteTitle: 'Naibalik ang Bilog ng Cross-Reference!',
      chainCompleteDesc: 'Naihabi mong muli ang bawat talata sa isang matibay na bilog ng katotohanan.',
      nextLevel: 'Susunod na Antas',
      replayChain: 'Ulitin ang Web',
      webMapTitle: 'Pabilog na Mapa ng Cross-Reference',
      webMapSub: '66 Aklat (Gen → Pah) — Pindutin ang nakakabit na talata para mabasa.',
      packLabel: 'Pack',
      packCore: '8 Pangunahing Web',
      packChristmas: 'Pasko at Mabuting Pastol',
      packEndless: 'Walang Hanggan (Lv 9–300+)',
      seasonLabel: 'Panahong Liturhikal',
      langLabel: 'Wika',
      themeLabel: 'Tema',
      soundLabel: 'Tunog',
      logLabel: 'Mga Nakakabit na Talata',
      close: 'Isara',
      intro1: '63,779 Cross-References — Iisang Kuwento',
      intro2: 'Hinabi sa Isang Matibay na Bilog ng Katotohanan...',
      intro3: 'Nabasag ng Pag-atake — Mag-swing at Ayusin ang Web!',
      intro4: 'Handa na ang Berean Web-Weaver! Asintahin at Mag-swing!',
      controlsHint: 'I-drag ang kaliwang singsing (o WASD) • Pindutin nang matagal ang kanang singsing (o Space).',
      chordsLbl: 'Hibla',
      bombsLbl: 'Na-defuse',
      scrollsLbl: 'Balumbon',
      noSenseLeft: 'Walang natitirang Sense — mag-defuse ng bomba!',
      noZipLeft: 'Nagre-recharge pa ang Zip!'
    },
    he: {
      appTitle: 'קורי הכתובים: טווה ההצלבות',
      levelPrefix: 'שלב',
      skipIntro: 'דלג',
      replayIntro: 'נגן פתיח שוב',
      pauseTitle: 'השהיה ולימוד',
      resume: 'המשך בתנופה',
      senseBtn: 'חוש',
      zipBtn: 'זינוק',
      webBtn: 'רשת',
      sourcesBtn: 'מקורות',
      insightDefault: 'התנדנד אל שבר ההצלבה הזוהר הבא!',
      decoyBounce: 'שבר הטעיה! בדוק את הרמז:',
      rescueMsg: 'חילוץ במצנח משי! חזרת אל השבר הבטוח האחרון.',
      bombDefused: 'פצצת עיוות נעטפה ונוטרלה! +75',
      bombHit: 'פצצת עיוות טלטלה את הקור! המשך!',
      chordPatched: 'המיתר חובר!',
      chainCompleteTitle: 'מעגל ההצלבות שוקם!',
      chainCompleteDesc: 'ארגת כל פסוק חזרה אל מעגל אמת בלתי ניתן לשבירה.',
      nextLevel: 'לשלב הבא',
      replayChain: 'שחק שוב',
      webMapTitle: 'מפת קורי ההצלבות המעגלית',
      webMapSub: '66 ספרים (בראשית ← התגלות) — הקש על קישור משוקם לקריאה.',
      packLabel: 'חבילת קורים',
      packCore: '8 רשתות ליבה',
      packChristmas: 'התגלמות והרועה הטוב',
      packEndless: 'אינסופי (שלב 9–300+)',
      seasonLabel: 'עונה ליטורגית',
      langLabel: 'שפה',
      themeLabel: 'ערכת נושא',
      soundLabel: 'צלילים',
      logLabel: 'הצלבות שחוברו',
      close: 'סגור',
      intro1: '63,779 הפניות צולבות — סיפור מאוחד אחד',
      intro2: 'שזורות יחד למעגל אמת בלתי ניתן לשבירה...',
      intro3: 'נופץ בהתקפה — הזנק ותקן את הרשת!',
      intro4: 'אורג ברֵאה מוכן! כוון והתנדנד!',
      controlsHint: 'גרור את הטבעת השמאלית (או WASD) לכיוון • החזק את הטבעת הימנית (או רווח) לתנופה.',
      chordsLbl: 'מיתרים',
      bombsLbl: 'נוטרלו',
      scrollsLbl: 'מגילות',
      noSenseLeft: 'אין טעינות חוש — נטרל פצצה!',
      noZipLeft: 'הזינוק נטען מחדש!'
    },
    ar: {
      appTitle: 'شبكة الكتاب المقدس: متأرجح الشواهد المتقابلة',
      levelPrefix: 'المستوى',
      skipIntro: 'تخطي',
      replayIntro: 'إعادة المقدمة',
      pauseTitle: 'إيقاف مؤقت ودراسة',
      resume: 'متابعة التأرجح',
      senseBtn: 'استشعار',
      zipBtn: 'اندفاع',
      webBtn: 'الشبكة',
      sourcesBtn: 'المصادر',
      insightDefault: 'تأرجح نحو شظية الشاهد المتقابل المتوهجة التالية!',
      decoyBounce: 'شظية تمويه! راجع الدليل:',
      rescueMsg: 'إنقاذ بمظلة الحرير! تمت العودة إلى آخر شظية آمنة.',
      bombDefused: 'تم تغليف قنبلة التشويه وتعطيلها! +75',
      bombHit: 'هزّت قنبلة التشويه خيطك! واصل التأرجح!',
      chordPatched: 'تم وصل الوتر!',
      chainCompleteTitle: 'تم ترميم دائرة الشواهد!',
      chainCompleteDesc: 'لقد نسجت كل شاهد كتابي في دائرة حق لا تنكسر.',
      nextLevel: 'المستوى التالي',
      replayChain: 'إعادة السلسلة',
      webMapTitle: 'خريطة دائرة الشواهد المتقابلة',
      webMapSub: '66 سفرًا (التكوين ← الرؤيا) — اضغط على أي رابط لقراءة الآية.',
      packLabel: 'حزمة الشبكة',
      packCore: '8 شبكات أساسية',
      packChristmas: 'التجسد والراعي الصالح',
      packEndless: 'لانهائي (مستوى 9–300+)',
      seasonLabel: 'الموسم الليتورجي',
      langLabel: 'اللغة',
      themeLabel: 'المظهر',
      soundLabel: 'الصوت',
      logLabel: 'الشواهد الموصولة',
      close: 'إغلاق',
      intro1: '63,779 شاهدًا متقابلاً — قصة واحدة مترابطة',
      intro2: 'منسوجة في دائرة حق لا تنكسر...',
      intro3: 'تحطمت بالهجوم — تأرجح وأصلح الشبكة!',
      intro4: 'نساج بيرية مستعد! صوّب وتأرجح!',
      controlsHint: 'اسحب الحلقة اليسرى للتصويب • اضغط مطولاً على الحلقة اليمنى للتأرجح.',
      chordsLbl: 'الأوتار',
      bombsLbl: 'المعطلة',
      scrollsLbl: 'المخطوطات',
      noSenseLeft: 'نفدت شحنات الاستشعار — عطّل قنبلة!',
      noZipLeft: 'الاندفاع قيد إعادة الشحن!'
    },
    fa: {
      appTitle: 'تار کتاب مقدس: تاب‌خور ارجاعات متقابل',
      levelPrefix: 'مرحله',
      skipIntro: 'رد کردن',
      replayIntro: 'پخش دوباره مقدمه',
      pauseTitle: 'توقف و مطالعه',
      resume: 'ادامه حرکت',
      senseBtn: 'حسگر',
      zipBtn: 'پرش',
      webBtn: 'تار',
      sourcesBtn: 'منابع',
      insightDefault: 'به سوی قطعه ارجاع متقابل درخشان بعدی تاب بخورید!',
      decoyBounce: 'قطعه فریبنده! سرنخ را ببینید:',
      rescueMsg: 'نجات با چتر ابریشمی! بازگشت به آخرین قطعه امن.',
      bombDefused: 'بمب تحریف پیچیده و خنثی شد! +75',
      bombHit: 'بمب تحریف تار شما را لرزاند! ادامه دهید!',
      chordPatched: 'وتر متصل شد!',
      chainCompleteTitle: 'دایره ارجاعات بازسازی شد!',
      chainCompleteDesc: 'همه آیات را دوباره در یک دایره حقیقت شکست‌ناپذیر بافتید.',
      nextLevel: 'مرحله بعدی',
      replayChain: 'تکرار زنجیره',
      webMapTitle: 'نقشه دایره‌ای ارجاعات متقابل',
      webMapSub: '۶۶ کتاب (پیدایش ← مکاشفه) — برای خواندن آیه روی هر پیوند بزنید.',
      packLabel: 'بسته تار',
      packCore: '۸ تار اصلی',
      packChristmas: 'تجسم و شبان نیکو',
      packEndless: 'بی‌پایان (مرحله ۹–۳۰۰+)',
      seasonLabel: 'فصل مذهبی',
      langLabel: 'زبان',
      themeLabel: 'پوسته',
      soundLabel: 'صدا',
      logLabel: 'ارجاعات متصل‌شده',
      close: 'بستن',
      intro1: '۶۳٬۷۷۹ ارجاع متقابل — یک داستان یکپارچه',
      intro2: 'بافته‌شده در دایره شکست‌ناپذیر حقیقت...',
      intro3: 'در حمله شکسته شد — تاب بخورید و تار را ترمیم کنید!',
      intro4: 'بافنده بِرِیَه آماده است! نشانه بگیرید و تاب بخورید!',
      controlsHint: 'حلقه چپ را بکشید تا نشانه بگیرید • حلقه راست را نگه دارید تا تاب بخورید.',
      chordsLbl: 'وترها',
      bombsLbl: 'خنثی‌شده',
      scrollsLbl: 'طومارها',
      noSenseLeft: 'شارژ حسگر تمام شد — بمبی را خنثی کنید!',
      noZipLeft: 'پرش در حال شارژ مجدد است!'
    }
  };

  global.SWS_DATA = {
    BOOKS_66: BOOKS_66,
    CORE_CHAINS: CORE_CHAINS,
    DECOY_POOL: DECOY_POOL,
    ENDLESS_CLUSTERS: ENDLESS_CLUSTERS,
    I18N: I18N,
    getChainForLevel: getChainForLevel
  };
})(window);
