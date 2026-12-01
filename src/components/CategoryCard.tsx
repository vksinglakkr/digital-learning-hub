import React from 'react'
import { Link } from 'react-router-dom'
import {
  BarChart3,
  Workflow,
  TableProperties,
  GitBranch,
  Sparkles,
  Binary,
  ArrowRight,
  Layers,
  Mail,
  Calendar,
  ShieldCheck,
  ShieldAlert,
  Camera,
  Navigation,
  ShoppingBag,
  Smartphone
} from 'lucide-react'
import type { CategoryItem } from '../types'

interface CategoryCardProps {
  category: CategoryItem
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  const getCategoryDetails = () => {
    switch (category.id) {
      case 'power-bi':
        return {
          icon: <BarChart3 className="w-8 h-8 text-amber-500" />,
          iconBg: 'bg-amber-50 border-amber-200/80',
          cardHover: 'hover:border-amber-300',
          desc: 'Data से Insight और Dashboard बनाना सीखें।'
        }
      case 'n8n':
        return {
          icon: <Workflow className="w-8 h-8 text-orange-600" />,
          iconBg: 'bg-orange-50 border-orange-200/80',
          cardHover: 'hover:border-orange-300',
          desc: category.description || 'Setup Guides, Practical Workflows, Projects और structured learning journey।'
        }
      case 'math-magic':
        return {
          icon: <Binary className="w-8 h-8 text-blue-500" />,
          iconBg: 'bg-blue-50 border-blue-200/80',
          cardHover: 'hover:border-blue-300',
          desc: 'गणित के आसान और तेज़ Tricks सीखें।'
        }
      case 'gmail':
        return {
          icon: <Mail className="w-8 h-8 text-rose-500" />,
          iconBg: 'bg-rose-50 border-rose-200/80',
          cardHover: 'hover:border-rose-300',
          desc: 'Email को स्मार्ट तरीके से लिखें और Schedule करें।'
        }
      case 'calendar':
        return {
          icon: <Calendar className="w-8 h-8 text-blue-600" />,
          iconBg: 'bg-blue-50 border-blue-200/80',
          cardHover: 'hover:border-blue-300',
          desc: 'समय की कद्र, जीवन में शांति — दिन को बेहतर प्लान करें।'
        }
      case 'digital-banking':
        return {
          icon: <ShieldCheck className="w-8 h-8 text-emerald-600" />,
          iconBg: 'bg-emerald-50 border-emerald-200/80',
          cardHover: 'hover:border-emerald-300',
          desc: 'सीखें • समझें • सुरक्षित रहें — डिजिटल साथी व 72 सचित्र गाइड्स।'
        }
      case 'digital-safety':
        return {
          icon: <ShieldAlert className="w-8 h-8 text-amber-600" />,
          iconBg: 'bg-amber-50 border-amber-200/80',
          cardHover: 'hover:border-amber-300',
          desc: 'ऑनलाइन धोखाधड़ी से बचें, मोबाइल सुरक्षित रखें और जरूरत पड़ने पर सही मदद पाएँ।'
        }
      case 'camera-photos':
        return {
          icon: <Camera className="w-8 h-8 text-rose-600" />,
          iconBg: 'bg-rose-50 border-rose-200/80',
          cardHover: 'hover:border-rose-300',
          desc: 'पारिवारिक यादें सुरक्षित रखें और कैमरे के स्मार्ट फीचर्स सीखें।'
        }
      case 'maps-travel':
        return {
          icon: <Navigation className="w-8 h-8 text-sky-600" />,
          iconBg: 'bg-sky-50 border-sky-200/80',
          cardHover: 'hover:border-sky-300',
          desc: 'रास्ता ढूँढना हो, Cab बुलानी हो या Train से जाना हो — मोबाइल बने आपका मददगार!'
        }
      case 'citizen-services':
        return {
          icon: <ShoppingBag className="w-8 h-8 text-indigo-600" />,
          iconBg: 'bg-indigo-50 border-indigo-200/80',
          cardHover: 'hover:border-indigo-300',
          desc: 'घर बैठे हर काम — किराना, खाना, दवाई, बिल भुगतान और जरूरी सरकारी सेवाएं।'
        }
      case 'smart-work':
        return {
          icon: <Smartphone className="w-8 h-8 text-teal-600" />,
          iconBg: 'bg-teal-50 border-teal-200/80',
          cardHover: 'hover:border-teal-300',
          desc: 'फोन की जरूरी सेटिंग्स, बैटरी बचत, Google टूल्स, WhatsApp और रोजमर्रा के स्मार्ट फीचर्स।'
        }
      default: {
        let iconElem = <Layers className="w-8 h-8 text-teal-600" />
        if (category.iconName === 'BarChart3') iconElem = <BarChart3 className="w-8 h-8 text-teal-600" />
        else if (category.iconName === 'Workflow') iconElem = <Workflow className="w-8 h-8 text-teal-600" />
        else if (category.iconName === 'TableProperties') iconElem = <TableProperties className="w-8 h-8 text-teal-600" />
        else if (category.iconName === 'GitBranch') iconElem = <GitBranch className="w-8 h-8 text-teal-600" />
        else if (category.iconName === 'Sparkles') iconElem = <Sparkles className="w-8 h-8 text-teal-600" />
        else if (category.iconName === 'Binary') iconElem = <Binary className="w-8 h-8 text-teal-600" />
        else if (category.iconName === 'Mail') iconElem = <Mail className="w-8 h-8 text-rose-600" />
        else if (category.iconName === 'ShoppingBag') iconElem = <ShoppingBag className="w-8 h-8 text-indigo-600" />
        else if (category.iconName === 'Smartphone') iconElem = <Smartphone className="w-8 h-8 text-teal-600" />
        return {
          icon: iconElem,
          iconBg: 'bg-teal-50 border-teal-200',
          cardHover: 'hover:border-teal-300',
          desc: category.description
        }
      }
    }
  }

  const { icon, iconBg, cardHover, desc } = getCategoryDetails()

  return (
    <Link
      to={`/category/${category.slug}`}
      className={`group relative bg-white border border-slate-200 rounded-2xl p-6 ${cardHover} hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-200 flex items-center justify-between gap-4 focus:outline-hidden`}
    >
      <div className="flex items-center gap-4 min-w-0">
        <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform ${iconBg}`}>
          {icon}
        </div>
        <div className="min-w-0">
          <h3 className="text-xl font-bold text-slate-900 group-hover:text-teal-700 transition-colors leading-snug mb-1">
            {category.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
            {desc || category.description}
          </p>
          {(category.id === 'maps-travel' || category.slug === 'maps-travel') && (
            <p className="text-[11px] sm:text-xs font-semibold text-slate-500 mt-1">
              Google Maps • Cab & Auto • Train • FASTag
            </p>
          )}
          {(category.id === 'digital-safety' || category.slug === 'digital-safety') && (
            <p className="text-[11px] sm:text-xs font-semibold text-slate-500 mt-1">
              साइबर सुरक्षा • 1930 हेल्पलाइन • CEIR • फ्रॉड से बचाव
            </p>
          )}
          {(category.id === 'n8n' || category.slug === 'n8n') && (
            <p className="text-[11px] sm:text-xs font-semibold text-slate-500 mt-1">
              Setup Guides • Practical Workflows • Real Projects
            </p>
          )}
          {(category.id === 'smart-work' || category.slug === 'smart-work') && (
            <p className="text-[11px] sm:text-xs font-semibold text-slate-500 mt-1">
              फोन सेटिंग्स • WhatsApp • Google टूल्स • AI • बैटरी
            </p>
          )}
        </div>
      </div>

      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-teal-600 text-white flex items-center justify-center shrink-0 group-hover:bg-teal-700 group-hover:scale-105 transition-all shadow-xs">
        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-0.5 transition-transform" />
      </div>
    </Link>
  )
}
