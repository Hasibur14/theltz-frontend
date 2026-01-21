// types/contactDataTypes.ts
export interface SocialLinks {
  facebook: string;
  instagram: string;
  tiktok: string;
  linkedin: string;
  twitter: string;
  youtube: string;
}

export interface ContactData {
  _id?: string;
  customerSupportNo: string;
  email: string;
  address: string;
  googleMapsLink: string;
  playStoreLink: string;
  appStoreLink: string;
  socialLinks: SocialLinks;
  updatedAt?: string;
}




export interface EnquiryDataTypes {
  _id: string;
  name: string;
  email: string;
  reason: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}



export interface FormData {
  name: string;
  email: string;
  reason: string;
  description: string;
}

export interface FormErrors {
  name?: string;
  email?: string;
  reason?: string;
  description?: string;
  captcha?: string;
}
