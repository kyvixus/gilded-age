import { useState, useMemo } from "react";

const FLASHCARDS = [
  // ═══════════════════════════════════════════════════════════════
  // AFRICAN AMERICANS
  // ═══════════════════════════════════════════════════════════════

  // POSITIVE
  {
    id: 1,
    group: "African Americans",
    valence: "Positive",
    front: "13th, 14th & 15th Amendments",
    back: "The 13th Amendment (1865) abolished slavery. The 14th Amendment (1868) granted citizenship and equal protection under the law. The 15th Amendment (1870) prohibited denial of the vote based on race. These formed the constitutional basis for African American civil rights, though enforcement was weak after Reconstruction ended in 1877.",
    examTip: "Use these to evaluate interpretations arguing the Gilded Age was wholly negative — the legal framework existed, even if undermined."
  },
  {
    id: 2,
    group: "African Americans",
    valence: "Positive",
    front: "Reconstruction Achievements (1865–1877)",
    back: "During Reconstruction, African Americans held political office for the first time: Hiram Revels and Blanche K. Bruce served as US Senators from Mississippi. The Freedmen's Bureau provided education and aid. The 1866 Civil Rights Act and 1875 Civil Rights Act attempted to protect equal access to public accommodations. Federal troops enforced rights in the South under Presidents Grant.",
    examTip: "Important context for evaluating the scale of regression during the Gilded Age — things had been better during Reconstruction."
  },
  {
    id: 3,
    group: "African Americans",
    valence: "Positive",
    front: "Booker T. Washington & Self-Help",
    back: "Washington founded the Tuskegee Institute (1881) and promoted economic self-improvement and vocational education as the route to advancement. His 'Atlanta Compromise' speech (1895) urged African Americans to accept social segregation temporarily in exchange for economic opportunity. He gained white philanthropic support and built a powerful network (the 'Tuskegee Machine').",
    examTip: "Historians debate whether accommodation was pragmatic realism or a betrayal of political rights. Use this to challenge or support interpretations about African American agency."
  },
  {
    id: 4,
    group: "African Americans",
    valence: "Positive",
    front: "Ida B. Wells & Anti-Lynching Campaign",
    back: "Ida B. Wells launched an investigative journalism campaign against lynching in the 1890s, publishing 'Southern Horrors' (1892) and 'A Red Record' (1895). She demonstrated that lynching was about maintaining white supremacy, not punishing crime. Her work gained international attention and laid groundwork for later NAACP campaigns.",
    examTip: "Strong evidence of African American resistance and agency during the Gilded Age. Use to challenge interpretations that portray African Americans as passive victims."
  },
  {
    id: 5,
    group: "African Americans",
    valence: "Positive",
    front: "Growth of Black Communities & Institutions",
    back: "African Americans built independent institutions: churches (especially Baptist and Methodist), schools, colleges (Howard, Fisk, Tuskegee), newspapers, and businesses. 'Black towns' emerged, built around family and community networks. Black professionals — teachers, ministers, doctors, shopkeepers — served their communities and created a black middle class, however small.",
    examTip: "This supports interpretations arguing African Americans exercised agency and resilience. Examiners value evidence that communities 'turned inwards' to build pride and self-sufficiency."
  },
  {
    id: 6,
    group: "African Americans",
    valence: "Positive",
    front: "Enforcement Acts (1870–1871) & Early Federal Action",
    back: "The three Enforcement Acts (also called the Ku Klux Klan Acts) made it a federal crime to interfere with voting rights and authorised the President to use military force against the KKK. Under President Grant, hundreds of Klansmen were arrested and the first KKK was effectively destroyed by 1872. This shows the federal government could act when political will existed.",
    examTip: "Use to evaluate whether government failure was inevitable or a political choice. The Compromise of 1877 'bargained away' protection."
  },
  {
    id: 7,
    group: "African Americans",
    valence: "Positive",
    front: "Economic Opportunities in Industrialisation",
    back: "Industrialisation created some employment opportunities for African Americans. Employers seeking cheap labour hired African Americans, particularly in steel, mining and railroad industries. Some African Americans migrated to Northern cities for factory work, beginning patterns that would become the Great Migration. Industrial employment, though exploitative, offered alternatives to Southern sharecropping.",
    examTip: "This is nuanced evidence — use it to evaluate interpretations about whether economic change helped or harmed. The opportunities were real but severely limited."
  },

  // NEGATIVE
  {
    id: 8,
    group: "African Americans",
    valence: "Negative",
    front: "Jim Crow Laws & Legal Segregation",
    back: "From the 1880s–1890s, Southern states passed Jim Crow laws enforcing racial segregation in all areas of public life: schools, railroads, streetcars, hotels, restaurants, hospitals, parks, theatres, drinking fountains, and restrooms. Segregation was presented as a 'modern' and 'liberal alternative' to racial violence, but in reality enforced a rigid racial hierarchy and daily humiliation.",
    examTip: "Central to almost any Gilded Age interpretation question on African Americans. The mark scheme specifically references segregation spreading to 'virtually all areas of public life'."
  },
  {
    id: 9,
    group: "African Americans",
    valence: "Negative",
    front: "Plessy v. Ferguson (1896)",
    back: "The Supreme Court ruled 7–1 that racial segregation was constitutional under the doctrine of 'separate but equal'. Homer Plessy, who was 7/8 white, had been arrested for sitting in a whites-only railroad car in Louisiana. The ruling gave legal sanction to Jim Crow and was not overturned until Brown v. Board of Education in 1954. Justice Harlan's lone dissent called the Constitution 'colour-blind'.",
    examTip: "Essential case. Shows the Supreme Court actively legitimising segregation. Use to evaluate the role of the judiciary as a barrier to civil rights."
  },
  {
    id: 10,
    group: "African Americans",
    valence: "Negative",
    front: "Disenfranchisement Methods",
    back: "Southern states systematically stripped African Americans of the vote through: literacy tests (administered unfairly), poll taxes (which poor African Americans couldn't afford), grandfather clauses (exempting those whose grandfathers had voted, i.e. whites), white primaries, and intimidation/violence. Mississippi led the way with its 1890 constitution, explicitly designed to disenfranchise black voters. Other Southern states followed.",
    examTip: "The mark scheme references 'rapid disenfranchisement' and the 'anti-black rage of 1890'. This is key evidence for any negative interpretation of the period."
  },
  {
    id: 11,
    group: "African Americans",
    valence: "Negative",
    front: "Lynching & Racial Violence",
    back: "Lynching was a systematic tool of racial terror. Between 1882 and 1901, over 100 African Americans were lynched per year, with a peak in the 1890s. Lynching was used to punish any assertion of social, political, or economic power by black men. The myth of the 'black brute' — a predatory threat to white women — was used to justify murders. Coroners routinely recorded 'death at the hands of persons unknown'.",
    examTip: "Powerful evidence of violent white supremacy. Connects to Social Darwinism and the failure of federal government to intervene after 1877."
  },
  {
    id: 12,
    group: "African Americans",
    valence: "Negative",
    front: "The Compromise of 1877 & End of Reconstruction",
    back: "The disputed 1876 election was resolved by the Compromise of 1877: Republican Rutherford B. Hayes became President in exchange for withdrawing federal troops from the South. This ended Reconstruction and left African Americans without federal protection. As historian Daniel Kato argues, 'the political will to stop racial violence in the South did not simply disappear; rather, it was bargained away.'",
    examTip: "Key turning point. Use to evaluate interpretations about whether the federal government helped or failed African Americans — this was a deliberate political choice."
  },
  {
    id: 13,
    group: "African Americans",
    valence: "Negative",
    front: "Civil Rights Cases (1883)",
    back: "The Supreme Court ruled the 1875 Civil Rights Act unconstitutional (United States v. Harris, 1883). The Court declared that the 14th Amendment only prohibited discrimination by state governments, not by private individuals or businesses. This meant private discrimination in hotels, theatres, and transport was legal, gutting federal civil rights protections and leaving African Americans reliant on hostile state governments.",
    examTip: "Shows the Supreme Court narrowing the 14th Amendment to make it ineffective. Paired with Plessy (1896), this demonstrates judicial hostility to civil rights."
  },
  {
    id: 14,
    group: "African Americans",
    valence: "Negative",
    front: "Sharecropping & Economic Exploitation",
    back: "Most freed African Americans in the South became sharecroppers — farming land owned by whites in exchange for a share of the crop. The system trapped them in cycles of debt: they had to buy supplies on credit from the landowner's store at inflated prices. Sharecropping created economic dependency little better than slavery. By 1880, over 80% of black farmers in the Deep South were sharecroppers.",
    examTip: "Economic evidence is essential for a thorough evaluation. Sharecropping shows that legal freedom did not translate into economic freedom."
  },
  {
    id: 15,
    group: "African Americans",
    valence: "Negative",
    front: "Social Darwinism & 'Scientific' Racism",
    back: "Social Darwinism applied Darwin's ideas of evolution to justify racial hierarchy — arguing white supremacy was natural and scientifically proven. This pseudo-science was used to argue African Americans were 'unequipped' for citizenship and 'naturally less civilised'. It provided intellectual cover for segregation, disenfranchisement, and violence, making racism seem modern and progressive rather than backward.",
    examTip: "Important for understanding WHY regression happened. Connects economic ideology (laissez-faire) to racial ideology. Examiners reward understanding of the intellectual context."
  },
  {
    id: 16,
    group: "African Americans",
    valence: "Negative",
    front: "The Populist Threat & White Backlash",
    back: "In the 1890s, the Populist Party divided the white vote in the South, making the black vote the balance of power. Populists courted black voters. In response, the 'Bourbons' (Southern ruling class) revived the race issue and argued the black vote must be eliminated. Jim Crow segregation 'followed hard on disenfranchisement' — it was a deliberate political strategy to prevent cross-racial working-class alliances.",
    examTip: "This appears directly in OCR exam passages. It shows disenfranchisement was a political strategy, not just prejudice, which is a sophisticated analytical point."
  },

  // ═══════════════════════════════════════════════════════════════
  // NATIVE AMERICANS
  // ═══════════════════════════════════════════════════════════════

  // POSITIVE
  {
    id: 17,
    group: "Native Americans",
    valence: "Positive",
    front: "Dawes Act (1887) — Intended Benefits",
    back: "The Dawes Severalty Act aimed to turn Native Americans into landowners by dividing tribal lands into 160-acre individual allotments, with the promise of US citizenship after 25 years of land ownership. Supporters (including some reformers) believed it would integrate Native Americans into American society and give them economic independence. The Navajo tribe managed to increase their land from 4 million to 10 million acres.",
    examTip: "The Dawes Act is deeply contested. Examiners want you to recognise both the 'reformist' intention and the devastating consequences. Show both sides for a Level 6 answer."
  },
  {
    id: 18,
    group: "Native Americans",
    valence: "Positive",
    front: "Five Civilised Tribes & Native American Agency",
    back: "The Five Civilised Tribes (Cherokee, Chickasaw, Choctaw, Creek, Seminole) were initially exempted from the Dawes Act. They attempted to form their own state (Sequoia) and established a Native American council — an early example of collective political action and self-determination. Though the state of Sequoia was rejected by Congress, this showed Native Americans actively resisting assimilation.",
    examTip: "Use to challenge interpretations that Native Americans were passive victims. Even under extreme pressure, some exercised political agency."
  },
  {
    id: 19,
    group: "Native Americans",
    valence: "Positive",
    front: "Ghost Dance Movement (1889–1890)",
    back: "The Ghost Dance was a spiritual movement among Plains tribes, inspired by the Paiute prophet Wovoka. It promised the return of the buffalo, the disappearance of white settlers, and reunification with ancestors. It represented cultural resistance to forced assimilation and an assertion of Native identity and hope. The movement spread rapidly among the Lakota and other nations.",
    examTip: "Important as evidence of cultural resistance. However, it also led directly to the Wounded Knee Massacre (1890), so it demonstrates both agency and the violent consequences of resistance."
  },

  // NEGATIVE
  {
    id: 20,
    group: "Native Americans",
    valence: "Negative",
    front: "Dawes Act (1887) — Devastating Consequences",
    back: "The Dawes Act caused catastrophic land loss: Native Americans held 150 million acres before allotment but only 78 million by 1900 (and 48 million by 1934). 'Surplus' land was sold to white settlers. The Act undermined communal landholding (central to Native culture), destroyed tribal sovereignty, and imposed individual property ownership alien to most Native societies. Land was often given to men, undermining matriarchal traditions in many tribes.",
    examTip: "The land loss statistics are powerful evidence. Always pair intention with outcome — the Act's 'reformist' goals masked a policy of dispossession."
  },
  {
    id: 21,
    group: "Native Americans",
    valence: "Negative",
    front: "Boarding Schools & Cultural Destruction",
    back: "Government-funded boarding schools like the Carlisle Indian Industrial School (founded 1879) aimed to 'Kill the Indian, save the man' (Captain Richard Henry Pratt). Children were forcibly removed from families, had their hair cut, were forbidden to speak their languages, and were punished for practising their culture. This severed intergenerational cultural transmission and caused lasting trauma.",
    examTip: "Boarding schools are key evidence of the assimilation policy. They show government policy aimed at cultural genocide, not just political subordination."
  },
  {
    id: 22,
    group: "Native Americans",
    valence: "Negative",
    front: "Wounded Knee Massacre (1890)",
    back: "On 29 December 1890, the US 7th Cavalry massacred approximately 250–300 Lakota men, women, and children at Wounded Knee Creek, South Dakota. The Army had attempted to disarm the Lakota, fearing the Ghost Dance movement. Twenty soldiers received the Medal of Honor. Wounded Knee symbolised the end of armed Native resistance and the brutal enforcement of government control.",
    examTip: "A defining event of the period. Use it to evaluate interpretations about government policy — was it protection or destruction of Native peoples?"
  },
  {
    id: 23,
    group: "Native Americans",
    valence: "Negative",
    front: "Reservation System & Forced Relocation",
    back: "Native Americans were forced onto reservations — often the poorest, most barren land in the Dakotas, New Mexico, and Oklahoma. Reservations were intended to clear land for white settlement and confine Native peoples. Conditions were dire: poverty, malnutrition, and dependence on government rations. The reservation system destroyed nomadic lifestyles and economic self-sufficiency.",
    examTip: "Shows the broader context of land policy alongside the Dawes Act. Reservations were both containment and a tool of cultural destruction."
  },
  {
    id: 24,
    group: "Native Americans",
    valence: "Negative",
    front: "Curtis Act (1898) & Further Dispossession",
    back: "The Curtis Act extended the Dawes Act's allotment to the Five Civilised Tribes (previously exempted). It ended tribal self-governance, dissolved tribal courts, and imposed federal control over tribal lands. This reversed the limited autonomy these tribes had retained. Combined with the rejection of the State of Sequoia, it showed Congress had no intention of allowing Native self-determination.",
    examTip: "Demonstrates the escalation of assimilation policy. Even tribes that had adapted to American institutions were stripped of their governance."
  },
  {
    id: 25,
    group: "Native Americans",
    valence: "Negative",
    front: "Supreme Court Hostility",
    back: "Lone Wolf v. Hitchcock (1903) ruled that Congress could break treaties with Native Americans without consent, describing them as an 'ignorant race' requiring government guardianship. Cherokee Nation v. Hitchcock (1902) similarly upheld federal power over tribal agreements. These cases established that treaty rights offered no real legal protection — the government could unilaterally override them.",
    examTip: "Key legal evidence showing the judiciary was actively hostile. Parallels the Supreme Court's role in undermining African American rights (Plessy, Civil Rights Cases)."
  },
  {
    id: 26,
    group: "Native Americans",
    valence: "Negative",
    front: "Indian Wars & Military Conquest (1860s–1890s)",
    back: "The US Army fought systematic campaigns against Native peoples: Sand Creek Massacre (1864), Red Cloud's War (1866–68), Battle of Little Bighorn (1876), and the Nez Perce War (1877). Though Native Americans won some battles (Little Bighorn), the overall trajectory was military defeat, forced surrender, and confinement to reservations. These wars were driven by westward expansion, gold rushes, and railroad construction.",
    examTip: "Provides essential context for the Gilded Age. Military conquest preceded and enabled the 'reform' policies of allotment and assimilation."
  },

  // ═══════════════════════════════════════════════════════════════
  // LABOUR / TRADE UNIONS
  // ═══════════════════════════════════════════════════════════════

  // POSITIVE
  {
    id: 27,
    group: "Labour/Trade Unions",
    valence: "Positive",
    front: "Knights of Labor (KOL) — Peak Membership",
    back: "Founded in 1869, the KOL became the first mass labour organisation, peaking at around 700,000 members by 1886. Unusually inclusive, the KOL admitted unskilled workers, women, and African Americans (though in segregated assemblies). They campaigned for the 8-hour day, equal pay for women, and the abolition of child labour. They represented the possibility of broad working-class solidarity.",
    examTip: "Use the KOL to evaluate interpretations about whether unions made progress. Their inclusivity contrasts with the AFL's exclusivity."
  },
  {
    id: 28,
    group: "Labour/Trade Unions",
    valence: "Positive",
    front: "American Federation of Labor (AFL) — Growth",
    back: "Founded by Samuel Gompers in 1886, the AFL focused on skilled, craft workers and pursued 'bread and butter' unionism: better wages, shorter hours, and improved conditions through collective bargaining. By 1900 it had around 500,000 members. The AFL's pragmatic approach achieved wage increases for skilled workers and established unions as permanent features of industrial life.",
    examTip: "The AFL's success was real but narrow. Use it to evaluate interpretations about whether union progress benefited all workers or only a privileged minority."
  },
  {
    id: 29,
    group: "Labour/Trade Unions",
    valence: "Positive",
    front: "Wage Growth for Skilled Workers",
    back: "During the Gilded Age, skilled workers saw some real wage increases as industrialisation created demand for specialist labour. The growth of consumer goods industries and competition for skilled labour gave some workers bargaining power. Unions like the AFL secured recognition and improved conditions in specific trades.",
    examTip: "The mark scheme notes that 'the demand for workers allowed them to win some concessions.' This is important for balanced evaluation."
  },
  {
    id: 30,
    group: "Labour/Trade Unions",
    valence: "Positive",
    front: "Strike Action & Worker Militancy",
    back: "Despite repression, workers undertook major industrial actions: the Great Railroad Strike (1877) spread across the nation and showed the potential of mass worker action. The Homestead Strike (1892) and Pullman Strike (1894), though defeated, demonstrated workers' willingness to fight for their rights and drew public attention to labour conditions.",
    examTip: "Strikes are evidence of both worker agency AND the limits of that agency, since all major strikes were defeated. Use them to evaluate both sides."
  },

  // NEGATIVE
  {
    id: 31,
    group: "Labour/Trade Unions",
    valence: "Negative",
    front: "Haymarket Affair (1886)",
    back: "During a labour rally in Chicago's Haymarket Square on 4 May 1886, a bomb killed 7 policemen. Eight anarchists were convicted (four executed) despite no evidence linking them to the bomber. The incident was used to associate unions with anarchism and violence, destroying the Knights of Labor's reputation and setting back the labour movement. Public opinion turned sharply against unions.",
    examTip: "Haymarket is crucial for understanding why the labour movement lost ground in the late 1880s. It shows how a single event could be weaponised against an entire movement."
  },
  {
    id: 32,
    group: "Labour/Trade Unions",
    valence: "Negative",
    front: "Homestead Strike (1892)",
    back: "When Andrew Carnegie's steel company (managed by Henry Frick) cut wages and locked out the union at the Homestead plant in Pennsylvania, workers clashed with 300 Pinkerton agents (private security), leaving 10 dead. The state governor sent 8,500 National Guard troops to break the strike. The Amalgamated Association of Iron and Steel Workers was crushed, and unionism in steel was effectively destroyed for decades.",
    examTip: "Shows the alliance between big business and state power against unions. The use of Pinkerton agents and military force is key evidence of anti-union violence."
  },
  {
    id: 33,
    group: "Labour/Trade Unions",
    valence: "Negative",
    front: "Pullman Strike (1894)",
    back: "A nationwide railroad strike and boycott led by Eugene Debs' American Railway Union (ARU), triggered by wage cuts at the Pullman Palace Car Company. President Cleveland sent 2,000 federal troops to break the strike, citing interference with mail delivery. Troops fired on protesters, killing 4. The Supreme Court upheld injunctions against strikers in In re Debs (1895), establishing a legal precedent for government strike-breaking.",
    examTip: "The Pullman Strike shows federal government hostility to unions at the highest level. In re Debs (1895) made injunctions a powerful anti-union weapon."
  },
  {
    id: 34,
    group: "Labour/Trade Unions",
    valence: "Negative",
    front: "AFL Exclusivity & Internal Divisions",
    back: "The AFL excluded unskilled workers, most women, African Americans, and new immigrants. It focused on skilled white male craftsmen. This fragmentation weakened the labour movement overall and meant the majority of the working class had no union representation. Divisions between craft and industrial unions, and between native-born and immigrant workers, were exploited by employers.",
    examTip: "The mark scheme specifically references 'lack of solidarity among workers' and employers' ability to 'exploit the divisions'. Internal division is a major exam theme."
  },
  {
    id: 35,
    group: "Labour/Trade Unions",
    valence: "Negative",
    front: "Government & Judicial Hostility",
    back: "The federal government consistently sided with employers: Presidents used federal troops against strikers (Hayes in 1877, Cleveland in 1894). The Supreme Court used the Sherman Anti-Trust Act (1890) — designed to break up monopolies — against unions instead, ruling that strikes were illegal 'restraints of trade'. Courts issued injunctions to ban strikes and pickets. Scab labour was used to replace strikers.",
    examTip: "Government hostility is central to evaluating labour rights in the Gilded Age. The irony of the Sherman Act being used against workers rather than monopolies is a strong analytical point."
  },
  {
    id: 36,
    group: "Labour/Trade Unions",
    valence: "Negative",
    front: "Laissez-Faire Ideology & Employer Power",
    back: "The dominant laissez-faire ideology held that government should not interfere in the economy. This benefited employers enormously: 'robber barons' like Carnegie, Rockefeller, and Vanderbilt controlled entire industries. Workers who caused trouble were dismissed and blacklisted. Poverty and the need to survive fundamentally weakened workers' ability to protest. The concept of 'liberty of contract' was used to strike down protective labour legislation.",
    examTip: "Connects to the broader Gilded Age context. Understanding the ideological climate helps explain why government, courts, and public opinion were hostile to unions."
  },
  {
    id: 37,
    group: "Labour/Trade Unions",
    valence: "Negative",
    front: "Violence Against Workers & Use of Private Armies",
    back: "Employers hired private security forces — most notably the Pinkerton National Detective Agency — to infiltrate, intimidate, and attack unions. At Homestead (1892), 300 Pinkertons were deployed. Companies also used armed guards, company towns (like Pullman, Illinois), and blacklisting to control workers. The violence was overwhelmingly directed at workers, not by them.",
    examTip: "Counters the narrative (promoted after Haymarket) that unions were the violent ones. The power imbalance between employers and workers is key context."
  },

  // ═══════════════════════════════════════════════════════════════
  // WOMEN
  // ═══════════════════════════════════════════════════════════════

  // POSITIVE
  {
    id: 38,
    group: "Women",
    valence: "Positive",
    front: "Growing Female Workforce",
    back: "The number of women in the workforce grew significantly: from about 15% in 1870 to 24% by 1900. Women made up 17% of the total workforce. They worked in textile mills, garment making, and food processing, and could earn up to $7 a week. Between 1870 and 1900, the number of unmarried women in work tripled. More women moved into white-collar roles: from 1% at the end of the Civil War to 40% by 1920.",
    examTip: "The mark scheme specifically cites these statistics (17% workforce, $7/week, textile/garment/food industries). Learn the numbers — they directly appear in exam mark schemes."
  },
  {
    id: 39,
    group: "Women",
    valence: "Positive",
    front: "State-Level Suffrage Gains",
    back: "Some states granted women the vote: Wyoming (1869, retained at statehood 1890), Utah (1870 — partly to show Mormonism didn't exploit women), Colorado (1893), and Idaho (1896). By 1900, four states had full women's suffrage. This demonstrated that change was possible at state level even when federal reform was blocked.",
    examTip: "Use these to evaluate positive interpretations, but note the severe limitations — the vast majority of American women still could not vote."
  },
  {
    id: 40,
    group: "Women",
    valence: "Positive",
    front: "Education Gains",
    back: "By 1890, there were more female than male high school graduates. African American girls going to high school reached 30% by 1914. Women's access to higher education expanded: 30% of all degrees were awarded to women by 1920. More women trained as teachers, and the feminisation of teaching created a major professional pathway. Female literacy rates improved significantly.",
    examTip: "Education gains are important evidence that the Gilded Age wasn't wholly negative for women. But note the limits — access to professional careers beyond teaching remained very restricted."
  },
  {
    id: 41,
    group: "Women",
    valence: "Positive",
    front: "Women's Organisations & Campaigning",
    back: "Women's clubs and campaign organisations proliferated: the Women's Christian Temperance Union (WCTU, founded 1874) became one of the largest women's organisations, connecting temperance to wider social reform. The NWSA and AWSA merged to form NAWSA in 1890, creating a unified suffrage organisation. Women were active in the settlement house movement (e.g. Jane Addams' Hull House, 1889), Progressive reform, and anti-lynching campaigns.",
    examTip: "Shows women's agency beyond just suffrage. The WCTU is especially important — it gave women a 'respectable' route into public life through moral reform."
  },
  {
    id: 42,
    group: "Women",
    valence: "Positive",
    front: "Women in Business & Professions",
    back: "Some women ran successful businesses during the Gilded Age. Madam C.J. Walker (born 1867) would become the first female self-made millionaire through her hair care products for African American women. Women entered professions as doctors, lawyers, and journalists in small but growing numbers. Clara Barton founded the American Red Cross (1881).",
    examTip: "The mark scheme notes that 'women could run successful businesses' as a counterpoint to negative interpretations. Individual examples add specificity to your evaluation."
  },

  // NEGATIVE
  {
    id: 43,
    group: "Women",
    valence: "Negative",
    front: "Minor v. Happersett (1875) — No Federal Vote",
    back: "The Supreme Court ruled in Minor v. Happersett (1875) that while women were citizens under the 14th Amendment, citizenship did not automatically confer the right to vote. States could decide whether women could vote in federal elections. This closed the legal route to suffrage through the 14th Amendment and meant women had to fight state by state — or push for a constitutional amendment.",
    examTip: "Key legal case showing the Supreme Court blocked women's rights, just as it blocked African American rights. The parallel is analytically valuable."
  },
  {
    id: 44,
    group: "Women",
    valence: "Negative",
    front: "Wage Inequality & Workplace Exploitation",
    back: "Women earned significantly less than men: an 1890 Bureau of Labour survey showed the majority of men earned higher wages than women for comparable work. Immigrant women were particularly exploited, working 70 hours per week to earn just $5. Women were largely confined to 'women's work' — domestic service, textiles, teaching. They had no access to managerial positions. Sexual exploitation by foremen and employers was widespread in factories.",
    examTip: "The mark scheme directly references the 70 hours/$5 statistic and sexual harassment. These are expected evidence points in the exam."
  },
  {
    id: 45,
    group: "Women",
    valence: "Negative",
    front: "Exclusion from Unions",
    back: "Women were largely excluded from trade unions. The AFL focused on skilled male craft workers and showed little interest in organising women. In 1882, a strike at a textile mill over a 20% pay cut received no union backing for the women involved. Without union support, women had no collective bargaining power and were easily exploited by employers.",
    examTip: "Links the women's and labour themes. The mark scheme notes unions 'offered little support to women' as evidence supporting negative interpretations."
  },
  {
    id: 46,
    group: "Women",
    valence: "Negative",
    front: "Limited Property Rights & Legal Status",
    back: "In many states, married women could not own property, sign contracts, or control their own earnings. The legal doctrine of 'coverture' meant that a wife's legal identity was subsumed into her husband's. Property ownership was often a prerequisite for voting, creating a double barrier. Divorce laws heavily favoured men, and child custody was typically awarded to fathers.",
    examTip: "Legal subordination is important context for understanding why suffrage progress was so slow. The connection between property rights and voting rights is analytically useful."
  },
  {
    id: 47,
    group: "Women",
    valence: "Negative",
    front: "The Sex Industry & Moral Double Standards",
    back: "During the Gilded Age, the value of the prostitution industry rose to over $6 million. Many women turned to sex work due to poverty and limited employment options — immigrant women working 70 hours for $5 sometimes found sex work more profitable. Yet women (not clients) were criminalised and stigmatised. This reflected a profound moral double standard in Victorian American society.",
    examTip: "The mark scheme references this statistic. It's powerful evidence that industrialisation's 'opportunities' for women were severely constrained."
  },
  {
    id: 48,
    group: "Women",
    valence: "Negative",
    front: "Divisions in the Suffrage Movement",
    back: "The women's movement was divided: the NWSA (led by Susan B. Anthony and Elizabeth Cady Stanton) pursued a federal amendment and allied with broader reform causes, while the AWSA (led by Lucy Stone) focused on state-by-state campaigns. They split over the 15th Amendment — some feminists opposed extending the vote to black men before white women, revealing racial tensions within the movement. They reunited as NAWSA in 1890, but internal divisions continued.",
    examTip: "The mark scheme across multiple years highlights internal divisions as hindering women's progress. The racial dimension adds historiographical depth."
  },
  {
    id: 49,
    group: "Women",
    valence: "Negative",
    front: "Opposition to Women's Rights",
    back: "Opposition came from multiple directions: male politicians and voters resisted suffrage; employers exploited female labour; the liquor industry feared women would vote for prohibition; Southern politicians feared women's suffrage would re-open the question of black suffrage. The 'cult of domesticity' and 'separate spheres' ideology held that women's proper role was in the home as wives and mothers, not in public life.",
    examTip: "Understanding the sources and nature of opposition is essential for evaluation. Opposition was not just prejudice — it was linked to economic and political interests."
  },

  // ═══════════════════════════════════════════════════════════════
  // EXAM TECHNIQUE CARDS
  // ═══════════════════════════════════════════════════════════════
  {
    id: 50,
    group: "Exam Technique",
    valence: "Technique",
    front: "What does Level 6 (26–30 marks) require?",
    back: "Level 6 requires: (1) Very good focus on the question throughout. (2) Thorough and sustained evaluation of BOTH interpretations. (3) Detailed and accurate knowledge of the historical context. (4) Understanding of the WIDER HISTORICAL DEBATE around the issue. (5) A convincing and supported analysis producing a clear judgement about which interpretation is more convincing. You must evaluate both passages AND use your own knowledge to test them.",
    examTip: "The wider historical debate is what separates Level 5 from Level 6. You need to know what historians argue, not just what happened."
  },
  {
    id: 51,
    group: "Exam Technique",
    valence: "Technique",
    front: "How to structure a 30-mark interpretation answer",
    back: "INTRO: Identify each passage's argument (positive/negative view?) and place them in the wider debate. PARA 1: Evaluate Passage A — what's convincing? Use own knowledge to support/challenge. PARA 2: Evaluate Passage A further — what's less convincing or missing? PARA 3: Evaluate Passage B — what's convincing? Use own knowledge to support/challenge. PARA 4: Evaluate Passage B further — what's less convincing or missing? CONCLUSION: Which is more convincing overall and why? Link to the wider debate.",
    examTip: "Don't just describe what the passages say — evaluate them using your own knowledge. Every paragraph should have: passage point → own knowledge → evaluation."
  },
  {
    id: 52,
    group: "Exam Technique",
    valence: "Technique",
    front: "Key Historiographical Debates — Gilded Age",
    back: "Key debates: (1) Was Reconstruction's failure inevitable or a political betrayal? (2) Was segregation a 'modern' development or continuity from slavery? (3) Was Booker T. Washington a pragmatist or an accommodationist who accepted white supremacy? (4) Did the Dawes Act represent genuine reform or calculated dispossession? (5) Did industrialisation create opportunities or just new forms of exploitation? (6) Were unions defeated by external repression or internal divisions?",
    examTip: "Frame your evaluation around these debates. Saying 'Interpretation A aligns with the view that...' shows you understand the wider historiography."
  },
  {
    id: 53,
    group: "Exam Technique",
    valence: "Technique",
    front: "Common Mistakes to Avoid",
    back: "(1) Don't just describe the passages — you must EVALUATE using own knowledge. (2) Don't use one passage to evaluate the other — use your own knowledge. (3) Don't ignore one passage — you must evaluate BOTH. (4) Don't write a general essay about the topic — everything must link to the passages. (5) Don't forget to reach a JUDGEMENT about which is more convincing. (6) Don't assert — always support points with specific evidence (dates, statistics, cases, names).",
    examTip: "At Level 3 (11–15), the mark scheme warns against 'use of information from one interpretation to support evaluation of the other'. This is a very common error."
  },
  {
    id: 54,
    group: "Exam Technique",
    valence: "Technique",
    front: "What 'Wider Historical Debate' Means in Practice",
    back: "This means showing you understand that historians disagree about the period. For example: 'Interpretation A reflects what historians call the \"Dunning School\" view that Reconstruction was a failure imposed on the South, whereas more recent historians like Eric Foner argue it was a genuine, if incomplete, attempt at racial democracy.' You don't need to name historians in every case, but showing awareness that these are CONTESTED interpretations is essential for Level 6.",
    examTip: "Even a sentence like 'This interpretation reflects the more pessimistic view that...' signals historiographical awareness. The mark scheme rewards this explicitly."
  }
];

const GROUPS = ["All", "African Americans", "Native Americans", "Labour/Trade Unions", "Women", "Exam Technique"];
const VALENCES = ["All", "Positive", "Negative", "Technique"];

const GROUP_COLORS = {
  "African Americans": { bg: "#1a1a2e", accent: "#e94560", tag: "#e94560" },
  "Native Americans": { bg: "#1a2e1a", accent: "#4ecdc4", tag: "#4ecdc4" },
  "Labour/Trade Unions": { bg: "#2e1a1a", accent: "#f39c12", tag: "#f39c12" },
  "Women": { bg: "#1a1a2e", accent: "#9b59b6", tag: "#9b59b6" },
  "Exam Technique": { bg: "#1e1e2e", accent: "#3498db", tag: "#3498db" },
};

const VALENCE_ICONS = {
  Positive: "▲",
  Negative: "▼",
  Technique: "★",
};

export default function GildedAgeFlashcards() {
  const [groupFilter, setGroupFilter] = useState("All");
  const [valenceFilter, setValenceFilter] = useState("All");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showTip, setShowTip] = useState(false);
  const [viewMode, setViewMode] = useState("card"); // "card" or "list"

  const filtered = useMemo(() => {
    return FLASHCARDS.filter((c) => {
      if (groupFilter !== "All" && c.group !== groupFilter) return false;
      if (valenceFilter !== "All" && c.valence !== valenceFilter) return false;
      return true;
    });
  }, [groupFilter, valenceFilter]);

  const card = filtered[currentIndex] || null;

  const handleNext = () => {
    setFlipped(false);
    setShowTip(false);
    setCurrentIndex((i) => (i + 1) % filtered.length);
  };

  const handlePrev = () => {
    setFlipped(false);
    setShowTip(false);
    setCurrentIndex((i) => (i - 1 + filtered.length) % filtered.length);
  };

  const handleFilterChange = (type, value) => {
    if (type === "group") setGroupFilter(value);
    else setValenceFilter(value);
    setCurrentIndex(0);
    setFlipped(false);
    setShowTip(false);
  };

  const groupCounts = useMemo(() => {
    const counts = {};
    GROUPS.forEach((g) => {
      if (g === "All") {
        counts[g] = FLASHCARDS.filter((c) => valenceFilter === "All" || c.valence === valenceFilter).length;
      } else {
        counts[g] = FLASHCARDS.filter((c) => c.group === g && (valenceFilter === "All" || c.valence === valenceFilter)).length;
      }
    });
    return counts;
  }, [valenceFilter]);

  const valenceCounts = useMemo(() => {
    const counts = {};
    VALENCES.forEach((v) => {
      if (v === "All") {
        counts[v] = FLASHCARDS.filter((c) => groupFilter === "All" || c.group === groupFilter).length;
      } else {
        counts[v] = FLASHCARDS.filter((c) => c.valence === v && (groupFilter === "All" || c.group === groupFilter)).length;
      }
    });
    return counts;
  }, [groupFilter]);

  const colors = card ? GROUP_COLORS[card.group] : { bg: "#1a1a2e", accent: "#e94560", tag: "#e94560" };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0d0d0d",
      color: "#e8e8e8",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      padding: "0",
      overflow: "hidden",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1a0a0a 0%, #0d0d1a 50%, #0a1a0a 100%)",
        borderBottom: "1px solid #333",
        padding: "20px 24px 16px",
      }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
            <h1 style={{
              fontSize: "1.6rem",
              fontWeight: 700,
              margin: 0,
              letterSpacing: "-0.02em",
              color: "#fff",
              fontFamily: "'Georgia', serif",
            }}>
              The Gilded Age
            </h1>
            <span style={{
              fontSize: "0.75rem",
              color: "#888",
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              fontFamily: "monospace",
            }}>
              c.1875–c.1895 · OCR Y319 · Depth Study
            </span>
          </div>
          <p style={{
            fontSize: "0.8rem",
            color: "#777",
            margin: "6px 0 0",
            fontStyle: "italic",
          }}>
            30-mark Interpretation Question · Section A
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 800, margin: "0 auto", padding: "16px 24px 40px" }}>

        {/* View Toggle */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 12 }}>
          <div style={{
            display: "inline-flex",
            background: "#1a1a1a",
            borderRadius: 6,
            overflow: "hidden",
            border: "1px solid #333",
          }}>
            {["card", "list"].map((m) => (
              <button
                key={m}
                onClick={() => setViewMode(m)}
                style={{
                  padding: "6px 14px",
                  background: viewMode === m ? "#333" : "transparent",
                  color: viewMode === m ? "#fff" : "#888",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "0.75rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  fontFamily: "monospace",
                }}
              >
                {m === "card" ? "Card View" : "List View"}
              </button>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ marginBottom: 10 }}>
            <label style={{
              fontSize: "0.65rem",
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              color: "#666",
              display: "block",
              marginBottom: 6,
              fontFamily: "monospace",
            }}>Group</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {GROUPS.map((g) => (
                <button
                  key={g}
                  onClick={() => handleFilterChange("group", g)}
                  style={{
                    padding: "5px 12px",
                    borderRadius: 4,
                    border: groupFilter === g ? "1px solid " + (g === "All" ? "#fff" : (GROUP_COLORS[g]?.accent || "#fff")) : "1px solid #333",
                    background: groupFilter === g ? (g === "All" ? "#222" : GROUP_COLORS[g]?.accent + "22") : "#111",
                    color: groupFilter === g ? (g === "All" ? "#fff" : GROUP_COLORS[g]?.accent) : "#888",
                    cursor: "pointer",
                    fontSize: "0.75rem",
                    fontFamily: "monospace",
                    transition: "all 0.15s ease",
                  }}
                >
                  {g} <span style={{ opacity: 0.5, fontSize: "0.65rem" }}>({groupCounts[g]})</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <label style={{
              fontSize: "0.65rem",
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              color: "#666",
              display: "block",
              marginBottom: 6,
              fontFamily: "monospace",
            }}>Valence</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {VALENCES.map((v) => (
                <button
                  key={v}
                  onClick={() => handleFilterChange("valence", v)}
                  style={{
                    padding: "5px 12px",
                    borderRadius: 4,
                    border: valenceFilter === v
                      ? `1px solid ${v === "Positive" ? "#27ae60" : v === "Negative" ? "#c0392b" : v === "Technique" ? "#3498db" : "#fff"}`
                      : "1px solid #333",
                    background: valenceFilter === v
                      ? (v === "Positive" ? "#27ae6022" : v === "Negative" ? "#c0392b22" : v === "Technique" ? "#3498db22" : "#222")
                      : "#111",
                    color: valenceFilter === v
                      ? (v === "Positive" ? "#27ae60" : v === "Negative" ? "#c0392b" : v === "Technique" ? "#3498db" : "#fff")
                      : "#888",
                    cursor: "pointer",
                    fontSize: "0.75rem",
                    fontFamily: "monospace",
                    transition: "all 0.15s ease",
                  }}
                >
                  {v === "All" ? v : `${VALENCE_ICONS[v] || ""} ${v}`} <span style={{ opacity: 0.5, fontSize: "0.65rem" }}>({valenceCounts[v]})</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div style={{
            textAlign: "center",
            padding: 60,
            color: "#666",
            fontStyle: "italic",
          }}>
            No flashcards match your current filters.
          </div>
        ) : viewMode === "card" ? (
          /* CARD VIEW */
          <>
            {/* Progress */}
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 12,
            }}>
              <span style={{ fontSize: "0.75rem", color: "#666", fontFamily: "monospace" }}>
                {currentIndex + 1} / {filtered.length}
              </span>
              <div style={{
                flex: 1,
                height: 2,
                background: "#222",
                margin: "0 16px",
                borderRadius: 1,
              }}>
                <div style={{
                  height: "100%",
                  width: `${((currentIndex + 1) / filtered.length) * 100}%`,
                  background: colors.accent,
                  borderRadius: 1,
                  transition: "width 0.3s ease",
                }} />
              </div>
            </div>

            {/* Card */}
            {card && (
              <div
                onClick={() => setFlipped(!flipped)}
                style={{
                  background: `linear-gradient(145deg, ${colors.bg}, #111)`,
                  border: `1px solid ${colors.accent}33`,
                  borderRadius: 12,
                  padding: "28px 24px",
                  minHeight: 280,
                  cursor: "pointer",
                  position: "relative",
                  transition: "border-color 0.3s ease",
                  userSelect: "none",
                }}
              >
                {/* Tags */}
                <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
                  <span style={{
                    fontSize: "0.65rem",
                    padding: "3px 8px",
                    borderRadius: 3,
                    background: colors.tag + "22",
                    color: colors.tag,
                    border: `1px solid ${colors.tag}44`,
                    fontFamily: "monospace",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                  }}>
                    {card.group}
                  </span>
                  <span style={{
                    fontSize: "0.65rem",
                    padding: "3px 8px",
                    borderRadius: 3,
                    background: card.valence === "Positive" ? "#27ae6022" : card.valence === "Negative" ? "#c0392b22" : "#3498db22",
                    color: card.valence === "Positive" ? "#27ae60" : card.valence === "Negative" ? "#c0392b" : "#3498db",
                    border: `1px solid ${card.valence === "Positive" ? "#27ae6044" : card.valence === "Negative" ? "#c0392b44" : "#3498db44"}`,
                    fontFamily: "monospace",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                  }}>
                    {VALENCE_ICONS[card.valence]} {card.valence}
                  </span>
                </div>

                {!flipped ? (
                  <div>
                    <h2 style={{
                      fontSize: "1.35rem",
                      fontWeight: 700,
                      lineHeight: 1.3,
                      margin: "0 0 20px",
                      color: "#fff",
                    }}>
                      {card.front}
                    </h2>
                    <p style={{
                      fontSize: "0.8rem",
                      color: "#555",
                      fontStyle: "italic",
                      position: "absolute",
                      bottom: 20,
                      left: 24,
                    }}>
                      Tap to reveal answer
                    </p>
                  </div>
                ) : (
                  <div>
                    <h3 style={{
                      fontSize: "1rem",
                      fontWeight: 700,
                      margin: "0 0 12px",
                      color: colors.accent,
                      opacity: 0.8,
                    }}>
                      {card.front}
                    </h3>
                    <p style={{
                      fontSize: "0.9rem",
                      lineHeight: 1.7,
                      color: "#ccc",
                      margin: 0,
                    }}>
                      {card.back}
                    </p>

                    {/* Exam Tip Toggle */}
                    <div style={{ marginTop: 16 }}>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowTip(!showTip);
                        }}
                        style={{
                          background: showTip ? "#f39c1222" : "#1a1a1a",
                          border: `1px solid ${showTip ? "#f39c1266" : "#333"}`,
                          color: showTip ? "#f39c12" : "#888",
                          padding: "5px 12px",
                          borderRadius: 4,
                          fontSize: "0.7rem",
                          cursor: "pointer",
                          fontFamily: "monospace",
                          textTransform: "uppercase",
                          letterSpacing: "0.1em",
                          transition: "all 0.15s ease",
                        }}
                      >
                        ★ Exam Tip {showTip ? "▲" : "▼"}
                      </button>
                      {showTip && (
                        <p style={{
                          fontSize: "0.82rem",
                          lineHeight: 1.6,
                          color: "#f39c12",
                          marginTop: 10,
                          padding: "10px 14px",
                          background: "#f39c1208",
                          borderLeft: "3px solid #f39c1244",
                          borderRadius: "0 4px 4px 0",
                        }}>
                          {card.examTip}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Navigation */}
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: 16,
              gap: 12,
            }}>
              <button
                onClick={handlePrev}
                style={{
                  flex: 1,
                  padding: "12px",
                  background: "#1a1a1a",
                  border: "1px solid #333",
                  color: "#ccc",
                  borderRadius: 6,
                  cursor: "pointer",
                  fontSize: "0.85rem",
                  fontFamily: "monospace",
                  transition: "background 0.15s",
                }}
              >
                ← Previous
              </button>
              <button
                onClick={handleNext}
                style={{
                  flex: 1,
                  padding: "12px",
                  background: "#1a1a1a",
                  border: "1px solid #333",
                  color: "#ccc",
                  borderRadius: 6,
                  cursor: "pointer",
                  fontSize: "0.85rem",
                  fontFamily: "monospace",
                  transition: "background 0.15s",
                }}
              >
                Next →
              </button>
            </div>
          </>
        ) : (
          /* LIST VIEW */
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {filtered.map((c, idx) => {
              const cc = GROUP_COLORS[c.group] || GROUP_COLORS["Exam Technique"];
              return (
                <details
                  key={c.id}
                  style={{
                    background: `linear-gradient(145deg, ${cc.bg}, #111)`,
                    border: `1px solid ${cc.accent}22`,
                    borderRadius: 8,
                    overflow: "hidden",
                  }}
                >
                  <summary style={{
                    padding: "14px 16px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    color: "#ddd",
                    listStyle: "none",
                  }}>
                    <span style={{
                      fontSize: "0.6rem",
                      color: "#666",
                      fontFamily: "monospace",
                      minWidth: 24,
                    }}>
                      {idx + 1}.
                    </span>
                    <span style={{
                      fontSize: "0.55rem",
                      padding: "2px 6px",
                      borderRadius: 3,
                      background: c.valence === "Positive" ? "#27ae6022" : c.valence === "Negative" ? "#c0392b22" : "#3498db22",
                      color: c.valence === "Positive" ? "#27ae60" : c.valence === "Negative" ? "#c0392b" : "#3498db",
                      fontFamily: "monospace",
                    }}>
                      {VALENCE_ICONS[c.valence]}
                    </span>
                    <span style={{ flex: 1 }}>{c.front}</span>
                    <span style={{
                      fontSize: "0.55rem",
                      padding: "2px 6px",
                      borderRadius: 3,
                      background: cc.tag + "22",
                      color: cc.tag,
                      fontFamily: "monospace",
                      whiteSpace: "nowrap",
                    }}>
                      {c.group}
                    </span>
                  </summary>
                  <div style={{
                    padding: "4px 16px 16px 50px",
                  }}>
                    <p style={{
                      fontSize: "0.85rem",
                      lineHeight: 1.7,
                      color: "#bbb",
                      margin: "0 0 10px",
                    }}>
                      {c.back}
                    </p>
                    <p style={{
                      fontSize: "0.78rem",
                      lineHeight: 1.5,
                      color: "#f39c12",
                      margin: 0,
                      padding: "8px 12px",
                      background: "#f39c1208",
                      borderLeft: "3px solid #f39c1244",
                      borderRadius: "0 4px 4px 0",
                    }}>
                      ★ {c.examTip}
                    </p>
                  </div>
                </details>
              );
            })}
          </div>
        )}

        {/* Stats Footer */}
        <div style={{
          marginTop: 32,
          padding: "16px 0",
          borderTop: "1px solid #222",
          display: "flex",
          justifyContent: "center",
          gap: 24,
          flexWrap: "wrap",
        }}>
          {Object.entries(GROUP_COLORS).filter(([k]) => k !== "Exam Technique").map(([group, c]) => {
            const pos = FLASHCARDS.filter((f) => f.group === group && f.valence === "Positive").length;
            const neg = FLASHCARDS.filter((f) => f.group === group && f.valence === "Negative").length;
            return (
              <div key={group} style={{ textAlign: "center" }}>
                <div style={{ fontSize: "0.6rem", color: c.accent, fontFamily: "monospace", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  {group}
                </div>
                <div style={{ fontSize: "0.7rem", color: "#666", fontFamily: "monospace" }}>
                  <span style={{ color: "#27ae60" }}>▲{pos}</span>{" "}
                  <span style={{ color: "#c0392b" }}>▼{neg}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
