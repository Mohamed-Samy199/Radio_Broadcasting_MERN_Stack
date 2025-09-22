

const azkar = [
    "سبحان الله وبحمده، سبحان الله العظيم",
    "اللهم صلِّ وسلم على نبينا محمد",
    "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير",
    "أستغفر الله العظيم وأتوب إليه",
    "اللهم اغفر لي ولوالدي وللمسلمين والمسلمات",
    "سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر"
];

export const getAzkar = async (req , res , next) => {
    const renderAzkar = azkar[Math.floor(Math.random() * azkar.length)];
    res.status(200).json({message : "Done" , azkar : renderAzkar})
}