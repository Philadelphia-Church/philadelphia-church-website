const declarationOfFaith = `We believe in God the Father Almighty, the Creator of heaven and earth.
We believe in Jesus Christ, His only Son, our Lord conceived by the Holy Spirit,
born of the Virgin Mary, who suffered for us under Pontius Pilate,
was crucified, died, and was buried, and descended to the place of the departed.
On the third day He rose again in victory, ascended into heaven,
and now reigns at the right hand of God the Father Almighty.
He will return to judge the living and the dead.
We believe in the Holy Spirit, the holy universal church, the fellowship of believers,
the forgiveness of sins, the resurrection of the body, and everlasting life in Christ. Amen.`;

const articles = [
  {
    title: 'Belief in God',
    text: `We believe in one Triune God, eternally existing in three Persons: the Father, the Son, and the Holy Spirit. These three are co-equal, co-eternal, and one in essence, power, and glory.`,
    references: 'Deuteronomy 6:4; Matthew 28:19; 2 Corinthians 13:14.',
  },
  {
    title: 'The Authority of the Scriptures',
    text: `We believe that the Holy Bible, consisting of the sixty-six (66) books of the Old and New Testaments, is the inspired, infallible, and authoritative Word of God. We believe that holy men of God wrote the Scriptures under the inspiration and guidance of the Holy Spirit. As the God-breathed Word, the Bible is the supreme and final authority for faith, doctrine, conduct, and Christian living.`,
    references: '2 Timothy 3:16-17; 2 Peter 1:20-21; Psalm 119:105; Hebrews 4:12.',
  },
  {
    title: 'The Divinity of Jesus Christ',
    text: `We believe that Jesus Christ is the eternal Son of God, fully God and fully man. He was conceived by the Holy Spirit, born of the Virgin Mary, lived a sinless life, performed miracles, revealed the Father, and fulfilled God's plan of redemption for humanity.`,
    references: 'Isaiah 7:14; Matthew 1:23; John 1:1, 14; Colossians 2:9; Hebrews 4:15.',
  },
  {
    title: 'The Crucifixion and Resurrection',
    text: `We believe that Jesus Christ died on the cross as the atoning sacrifice for our sins and rose bodily from the dead on the third day, securing victory over sin and death. We believe that He is the only mediator between God and humanity and the source of eternal life for all who believe in Him.`,
    references: 'Isaiah 53:5-6; Matthew 28:5-7; Romans 5:8; 1 Corinthians 15:3-4; 1 Timothy 2:5.',
  },
  {
    title: 'Salvation by Grace',
    text: `We believe that salvation is the free gift of God, received by grace through faith in Jesus Christ. Salvation cannot be earned through human effort or good works but is granted to all who place their trust in Christ as Lord and Saviour.`,
    references: 'John 3:16; Romans 10:9-10; Ephesians 2:8-9; Titus 3:5.',
  },
  {
    title: 'Repentance',
    text: `We believe that repentance is a sincere turning away from sin and turning to God through faith in the Lord Jesus Christ. Repentance is essential for salvation and is evidenced by a transformed life and ongoing obedience to God's Word.`,
    references: 'Mark 1:15; Acts 2:38; Acts 3:19; 2 Corinthians 7:10.',
  },
  {
    title: 'Water Baptism',
    text: `We believe that water baptism by full immersion is an act of obedience to Jesus Christ and a public declaration of repentance, faith, and identification with His death, burial, and resurrection. Candidates for baptism must have personally accepted Jesus Christ as Lord and Saviour and demonstrate a clear understanding of the Gospel and the significance of baptism.`,
    references: 'Matthew 28:19-20; Mark 16:16; Acts 2:38-41; Acts 8:36-38; Romans 6:3-4; Colossians 2:12.',
  },
  {
    title: 'Baptism in the Holy Spirit',
    text: `We believe in the baptism in the Holy Spirit as a distinct empowering work of God for believers, enabling them for effective Christian living, witness, and ministry. This experience is received by faith and is accompanied by the operation of the Holy Spirit according to God's will.`,
    references: 'Matthew 3:11; Acts 1:8; Acts 2:1-4; Acts 10:44-46; Acts 19:1-6.',
  },
  {
    title: 'Spiritual Gifts',
    text: `We believe that the Holy Spirit distributes spiritual gifts to believers according to His sovereign will for the edification of the Church, the work of ministry, and the advancement of God's Kingdom. Believers are encouraged to exercise their gifts in love and in accordance with biblical principles.`,
    references: '1 Corinthians 12:7-11; Romans 12:6-8; Ephesians 4:11-13; 1 Peter 4:10-11.',
  },
  {
    title: 'Holy Communion',
    text: `We believe that Holy Communion is a sacred ordinance instituted by Jesus Christ. By partaking of the bread and the cup, believers remember His body broken for us and His blood shed for the forgiveness of sins. Through faith in His finished work on the cross, we receive salvation and proclaim His death until He comes again.`,
    references: 'Matthew 26:26-28; Luke 22:19-20; 1 Corinthians 11:23-26.',
  },
  {
    title: 'The Church',
    text: `We believe that the Church is the Body of Christ on earth, consisting of all believers who have accepted Jesus Christ as Lord and Saviour. The Church is called to worship God, proclaim the Gospel, make disciples, uphold biblical truth, and minister to the spiritual and practical needs of people through the power of the Holy Spirit.`,
    references: 'Matthew 28:18-20; Acts 2:42-47; 1 Corinthians 12:12-27; Ephesians 4:11-16.',
  },
  {
    title: 'The Second Coming of Christ',
    text: `We believe that Jesus Christ will personally and visibly return in glory to judge the living and the dead and to establish His everlasting Kingdom. This future event, known as the Second Coming, is the blessed hope of all believers and calls us to live in faithfulness and readiness.`,
    references: 'Matthew 24:30-31; Acts 1:11; 1 Thessalonians 4:16-17; Titus 2:13; Revelation 22:12.',
  },
  {
    title: 'Eternal Destiny',
    text: `We believe that God desires to save, heal, restore, and transform people through His grace. We believe that every person will spend eternity either in Heaven or in Hell, and that each person's eternal destiny is determined by their response to the Lord Jesus Christ.`,
    references: 'John 3:16-18; John 14:6; Matthew 25:46; Romans 6:23; Revelation 20:11-15; Revelation 21:1-4.',
  },
  {
    title: 'The Purpose of Life',
    text: `We believe that Jesus Christ commissioned His Church before His ascension into heaven to preach the Gospel, make disciples of all nations, baptize believers, and teach them to observe all that He commanded. We believe that the Church is called to prepare believers for the coming of the Lord Jesus Christ.`,
    references: 'Matthew 28:18-20; Mark 16:15; Acts 1:8; Ephesians 4:11-13; Titus 2:13; Revelation 19:7.',
  },
];

export default function ArticlesOfFaith() {
  return (
    <div>
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold font-serif mb-4">Philadelphia Declaration</h1>
          <p className="text-lg md:text-2xl text-gray-100 mb-12">What we believe, as revealed in God's Word</p>

          <div className="max-w-3xl mx-auto">
            <p className="text-gray-100 italic whitespace-pre-line">{declarationOfFaith}</p>
          </div>
        </div>
      </section>

      <section className="section-container bg-surface">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="section-title">Articles of Faith</h2>
          {articles.map((article, index) => (
            <div key={article.title} className="flex gap-4">
              <span className="font-serif font-bold text-2xl text-primary-600 flex-shrink-0">
                {index + 1}.
              </span>
              <div>
                <h3 className="font-serif font-bold text-lg text-secondary-700 mb-1">
                  {article.title}
                </h3>
                <p className="text-gray-600">{article.text}</p>
                <p className="text-sm text-gray-400 italic mt-2">
                  Scripture References: {article.references}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
