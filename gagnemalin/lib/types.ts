export interface Opportunity {
  id: string
  title: string
  category: 'cashback' | 'missions' | 'jobs' | 'saving' | 'passive'
  description: string
  gain_estimate: number
  time_estimate: string
  difficulty: 'easy' | 'medium' | 'hard'
  affiliate_link: string
  premium_only: boolean
  country: string
  source_name: string
  is_active: boolean
  created_at: string
}

export interface User {
  id: string
  email: string
  first_name: string
  profile_type: string
  goal_amount: number
  is_premium: boolean
  premium_expiry: string
  country: string
  saved_opportunities: string[]
  created_at: string
}

export interface Subscription {
  id: string
  user_id: string
  plan: string
  start_date: string
  end_date: string
  status: 'active' | 'canceled' | 'expired'
  stripe_customer_id: string
  stripe_subscription_id: string
}
